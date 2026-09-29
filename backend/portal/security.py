import hashlib
import hmac
import ipaddress
import time

from django.conf import settings
from django.db import transaction
from django.db.models import F
from django.http import JsonResponse, HttpResponse

from .models import RateLimitBucket, Submission


PUBLIC_POST_PATHS = {'/api/demo/', '/api/complaints/', '/api/testimonials/', '/api/contact/'}
LOGIN_POST_PATHS = {'/gestion/ingresar/', '/admin/login/'}


def visible_submissions(user):
    rows = Submission.objects.all()
    if user.is_superuser or user.has_perm('portal.change_submission'):
        return rows
    return rows.filter(assigned_to=user)


def client_ip(request):
    peer = request.META.get('REMOTE_ADDR', '')
    trusted = set(settings.SECURITY_TRUSTED_PROXIES)
    if peer in trusted:
        forwarded = request.META.get('HTTP_X_REAL_IP', '')
        try:
            return str(ipaddress.ip_address(forwarded))
        except ValueError:
            pass
    try:
        return str(ipaddress.ip_address(peer))
    except ValueError:
        return 'unknown'


def allow(scope, identifier, limit, seconds):
    window = int(time.time()) // seconds
    value = f'{scope}:{window}:{identifier}'.encode('utf-8')
    key = hmac.new(settings.SECRET_KEY.encode('utf-8'), value, hashlib.sha256).hexdigest()
    with transaction.atomic():
        _, created = RateLimitBucket.objects.get_or_create(key=key)
        if created:
            return True
        return bool(RateLimitBucket.objects.filter(key=key, count__lt=limit).update(count=F('count') + 1))


class SecurityMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        response['Content-Security-Policy'] = (
            "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
            "font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https://images.unsplash.com; "
            "connect-src 'self'; form-action 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'"
        )
        return response

    def process_view(self, request, view_func, view_args, view_kwargs):
        if request.method != 'POST':
            return None
        ip = client_ip(request)
        if request.path in PUBLIC_POST_PATHS:
            allowed = allow('forms-burst', ip, 12, 60) and allow('forms-hour', ip, 40, 3600)
            if not allowed:
                return JsonResponse({'message': 'Has realizado varios envíos. Intenta más tarde.'}, status=429)
        elif request.path in LOGIN_POST_PATHS:
            username = request.POST.get('username', '').strip().casefold()[:150]
            allowed = allow('login-ip', ip, 20, 900)
            if allowed and username:
                allowed = allow('login-user', username, 10, 900)
            if not allowed:
                return HttpResponse('Demasiados intentos. Intenta más tarde.', status=429)
        return None
