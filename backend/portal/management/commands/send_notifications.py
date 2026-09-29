from django.core.management.base import BaseCommand
from django.core.mail import send_mail
from django.conf import settings
from django.utils import timezone
from portal.models import Notification
class Command(BaseCommand):
    help='Enviar notificaciones pendientes. Ejecutar una instancia a la vez.'
    def handle(self,*args,**kwargs):
        count=0
        for item in Notification.objects.filter(sent_at__isnull=True).order_by('id')[:100]:
            item.attempts+=1
            try:
                send_mail(item.subject,item.body,settings.DEFAULT_FROM_EMAIL,[item.recipient],fail_silently=False)
                item.sent_at=timezone.now();item.last_error='';count+=1
            except Exception as exc:item.last_error=type(exc).__name__
            item.save()
        self.stdout.write(f'Notificaciones procesadas correctamente: {count}. Backend: {settings.EMAIL_BACKEND}')
