import json, uuid
from decimal import Decimal
from django.conf import settings
from django.db import transaction, IntegrityError
from django.http import JsonResponse, HttpResponse, Http404
from django.shortcuts import render
from django.middleware.csrf import get_token
from django.views.decorators.http import require_GET, require_http_methods
from django.views.decorators.cache import never_cache
from django.utils import timezone
from django.utils.html import escape
from .models import Submission, Notification, ContentPage
from .forms import DemoForm, ComplaintForm, TestimonialForm, ContactForm
from .security import visible_submissions

@never_cache
@require_GET
def csrf(request):return JsonResponse({'csrfToken':get_token(request)})
@require_GET
def health(request):return JsonResponse({'status':'ok','service':'Medyxia'})

@require_GET
def robots_txt(request):
    sitemap = request.build_absolute_uri('/sitemap.xml')
    body = f'User-agent: *\nAllow: /\nDisallow: /gestion/\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: {sitemap}\n'
    return HttpResponse(body, content_type='text/plain; charset=utf-8')

@require_GET
def sitemap_xml(request):
    base = request.build_absolute_uri('/').rstrip('/')
    urls = [f'<url><loc>{escape(base + "/")}</loc></url>']
    for page in ContentPage.objects.filter(slug__in=['privacidad','terminos','cookies'], published=True):
        urls.append(f'<url><loc>{escape(base + "/" + page.slug + "/")}</loc><lastmod>{page.updated_at.date().isoformat()}</lastmod></url>')
    body = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(urls) + '</urlset>'
    return HttpResponse(body, content_type='application/xml; charset=utf-8')

def receipt(row):
    labels={'nombre':'Nombre','dni':'Documento','domicilio':'Domicilio','telefono':'Teléfono','email':'Correo','tipoBien':'Tipo de bien','monto':'Monto S/','descBien':'Descripción del bien','tipoReclamo':'Tipo de manifestación','descReclamo':'Detalle','pedido':'Pedido','menor':'Menor de edad','representante':'Representante'}
    lines=['MEDYXIA TECNOLOGÍA EN SALUD E.I.R.L.','RUC: 20611256489','Domicilio: Av. Mariscal Benavides 138, San Vicente, Cañete','LIBRO DE RECLAMACIONES',f'Código: {row.reference}',f'Fecha: {timezone.localtime(row.created_at).isoformat()}', '']
    lines.extend(f'{labels.get(k,k)}: {v}' for k,v in row.payload.items() if k not in ['website','requestId'])
    lines.extend(['','Conserva esta constancia de registro.','El registro no implica aceptación del contenido del reclamo por el proveedor.'])
    return '\n'.join(lines)

def result(row):
    return {'reference':row.reference,'createdAt':row.created_at.isoformat(),'receipt':receipt(row) if row.kind=='complaint' else '', 'receiptUrl':f'/api/receipts/{row.reference}/' if row.kind=='complaint' else '', 'message':'Registro guardado correctamente.'}

def submit(request,form_class,kind):
    try:
        body=json.loads(request.body)
        if not isinstance(body,dict):raise ValueError()
    except (ValueError,UnicodeDecodeError):return JsonResponse({'message':'Solicitud inválida.'},status=400)
    if body.get('website'):return JsonResponse({'message':'No se pudo aceptar el envío.'},status=400)
    form=form_class(body)
    if not form.is_valid():return JsonResponse({'message':'Revisa los campos indicados.','errors':{k:[x['message'] for x in v] for k,v in form.errors.get_json_data().items()}},status=400)
    data={k:str(v) if isinstance(v,(Decimal,uuid.UUID)) else v for k,v in form.cleaned_data.items()}
    request_id=data.pop('requestId');data.pop('website',None)
    existing=Submission.objects.filter(request_id=request_id).first()
    if existing:
        if existing.kind!=kind or existing.payload!=data:return JsonResponse({'message':'Este identificador ya se utilizó. Recarga el formulario.'},status=409)
        request.session['receipts']=(request.session.get('receipts',[])+[existing.reference])[-100:]
        return JsonResponse(result(existing))
    try:
        with transaction.atomic():
            row=Submission.objects.create(request_id=request_id,reference=f"MED-{'REC' if kind=='complaint' else 'DEM' if kind=='demo' else 'CON' if kind=='contact' else 'TES'}-{uuid.uuid4().hex[:16].upper()}",kind=kind,name=data.get('nombre',data.get('name','')),email=data.get('email',data.get('contact','') if '@' in data.get('contact','') else ''),company=data.get('empresa',data.get('clinic','')),payload=data)
            # An unverified address must never receive complaint or contact details.
            if settings.COMPANY_EMAIL:
                Notification.objects.create(submission=row,recipient=settings.COMPANY_EMAIL,
                    subject=f'Medyxia — {row.reference}',
                    body=f'Nuevo registro {row.reference}. Revisa los detalles en el portal administrativo de Medyxia.')
    except IntegrityError:
        row=Submission.objects.filter(request_id=request_id).first()
        if row and row.kind==kind and row.payload==data:return JsonResponse(result(row))
        return JsonResponse({'message':'No se pudo completar el envío. Intenta nuevamente.'},status=409)
    request.session['receipts']=(request.session.get('receipts',[])+[row.reference])[-100:]
    if settings.EMAIL_BACKEND == 'django.core.mail.backends.filebased.EmailBackend':
        from django.core.management import call_command
        from io import StringIO
        call_command('send_notifications',stdout=StringIO())
    return JsonResponse(result(row),status=201)

@never_cache
@require_http_methods(['POST'])
def demo(request):return submit(request,DemoForm,'demo')
@never_cache
@require_http_methods(['POST'])
def complaint(request):return submit(request,ComplaintForm,'complaint')
@never_cache
@require_http_methods(['GET','POST'])
def testimonials(request):
    if request.method=='POST':return submit(request,TestimonialForm,'testimonial')
    rows=Submission.objects.filter(kind='testimonial',approved=True)[:30]
    return JsonResponse({'items':[{'name':r.name,'role':r.payload['role'],'clinic':r.payload['clinic'],'quote':r.payload['message'],'stars':r.payload['stars']} for r in rows]})
@require_GET
def content(request,slug):
    page=ContentPage.objects.filter(slug=slug,published=True).first()
    if not page:return JsonResponse({'message':'Este contenido está pendiente de publicación por Medyxia.'},status=404)
    return JsonResponse({'title':page.title,'body':page.body,'updatedAt':page.updated_at.isoformat()})

@require_GET
def privacy_page(request):
    return public_content_page(request,'privacidad')

@require_GET
def terms_page(request):
    return public_content_page(request,'terminos')

@require_GET
def cookies_page(request):
    return public_content_page(request,'cookies')

def public_content_page(request,slug):
    page=ContentPage.objects.filter(slug=slug,published=True).first()
    if not page:raise Http404()
    sections=[]
    for block in page.body.split('\n\n'):
        first,*rest=block.split('\n')
        heading=first if first[:1].isdigit() and '. ' in first else ''
        sections.append({'heading':heading,'text':'\n'.join(rest) if heading else block})
    descriptions={
        'privacidad':'Conoce cómo Medyxia recoge, utiliza y protege tus datos personales en sus formularios públicos.',
        'terminos':'Consulta las condiciones de uso del sitio público de Medyxia y cómo se solicitan sus planes.',
        'cookies':'Consulta qué cookies técnicas usa el sitio de Medyxia y cómo controlar su uso.'
    }
    return render(request,'portal/privacy.html',{'page':page,'sections':sections,'description':descriptions[slug]})

@never_cache
@require_http_methods(['POST'])
def contact(request):return submit(request,ContactForm,'contact')
@never_cache
@require_GET
def receipt_download(request,reference):
    if reference not in request.session.get('receipts',[]):return JsonResponse({'message':'Acceso no autorizado a esta constancia.'},status=403)
    row=Submission.objects.filter(reference=reference,kind='complaint').first()
    if not row:return JsonResponse({'message':'Registro no encontrado.'},status=404)
    response=HttpResponse(receipt(row),content_type='text/plain; charset=utf-8')
    response['Content-Disposition']=f'attachment; filename="{row.reference}.txt"'
    return response

from django.contrib.admin.views.decorators import staff_member_required
from django.core.exceptions import PermissionDenied
from django.shortcuts import render,redirect,get_object_or_404
from django.core.paginator import Paginator
from django.db.models import Count,Q
from .models import Activity

@never_cache
@staff_member_required
@require_http_methods(['GET','POST'])
def management(request):
    if not request.user.has_perm('portal.view_submission'):raise PermissionDenied
    if request.method=='POST':
        if not request.user.has_perm('portal.change_submission'):raise PermissionDenied
        row=get_object_or_404(visible_submissions(request.user),pk=request.POST.get('id'))
        status=request.POST.get('status')
        if status not in dict(Submission._meta.get_field('status').choices):return JsonResponse({'message':'Estado inválido.'},status=400)
        note=request.POST.get('note','').strip()
        if len(note)>4000:return JsonResponse({'message':'Nota demasiado larga.'},status=400)
        with transaction.atomic():
            previous=row.status;row.status=status;row.save(update_fields=['status','updated_at'])
            Activity.objects.create(submission=row,author=request.user,note=f'Estado: {previous} → {status}. '+note)
        return redirect('/gestion/')
    rows=visible_submissions(request.user)
    for field in ['kind','status']:
        if request.GET.get(field):rows=rows.filter(**{field:request.GET[field]})
    query=request.GET.get('q','')[:200]
    if query:rows=rows.filter(Q(name__icontains=query)|Q(company__icontains=query)|Q(reference__icontains=query)|Q(email__icontains=query))
    counts=dict(visible_submissions(request.user).values('kind').annotate(total=Count('id')).values_list('kind','total'))
    assets=sorted((settings.BASE_DIR.parent/'frontend/dist/assets').glob('index-*.css'))
    return render(request,'management.html',{'page':Paginator(rows,20).get_page(request.GET.get('page')),'counts':counts,'pending':visible_submissions(request.user).filter(status='new').count(),'q':query,'kind':request.GET.get('kind',''),'status':request.GET.get('status',''),'kinds':Submission.Kind.choices,'statuses':Submission._meta.get_field('status').choices,'can_change':request.user.has_perm('portal.change_submission'),'css':'/assets/'+assets[0].name if assets else ''})
