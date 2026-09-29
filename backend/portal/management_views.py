from datetime import timedelta
from functools import wraps
from django import forms
from django.conf import settings
from django.contrib import messages
from django.contrib.auth import get_user_model
from django.contrib.auth.views import LoginView, LogoutView
from django.contrib.admin.forms import AdminAuthenticationForm
from django.contrib.auth.views import redirect_to_login
from django.core.exceptions import PermissionDenied
from django.core.paginator import Paginator
from django.db import transaction
from django.db.models import Count, Q
from django.db.models.functions import TruncDate
from django.http import HttpResponse
from django.shortcuts import get_object_or_404, redirect, render
from django.urls import reverse
from django.utils import timezone
from django.views.decorators.cache import never_cache
from django.views.decorators.http import require_GET, require_http_methods
from .models import Submission, Activity
from .security import visible_submissions

def shared(request, **kwargs):
    assets=sorted((settings.BASE_DIR.parent/'frontend/dist/assets').glob('index-*.css'))
    return dict(css='/assets/'+assets[0].name if assets else '', local=settings.DEBUG,
                can_change=request.user.has_perm('portal.change_submission'), **kwargs)

def portal_access(view):
    @wraps(view)
    def wrapped(request,*args,**kwargs):
        if not request.user.is_authenticated:
            return redirect_to_login(request.get_full_path(),'/gestion/ingresar/')
        if not request.user.is_active or not request.user.is_staff or not request.user.has_perm('portal.view_submission'):
            return render(request,'portal/forbidden.html',shared(request),status=403)
        return view(request,*args,**kwargs)
    return never_cache(wrapped)

class PortalLogin(LoginView):
    template_name='portal/login.html'
    authentication_form=AdminAuthenticationForm
    def get_success_url(self): return self.get_redirect_url() or reverse('portal-home')
    def get_context_data(self,**kwargs):
        context=super().get_context_data(**kwargs); context.update(shared(self.request)); return context

class PortalLogout(LogoutView):
    next_page='/gestion/ingresar/'

class Filters(forms.Form):
    q=forms.CharField(required=False,max_length=200,label='Buscar')
    kind=forms.ChoiceField(required=False,choices=[('','Todos los tipos')]+list(Submission.Kind.choices),label='Tipo')
    status=forms.ChoiceField(required=False,choices=[('','Todos los estados')]+list(Submission._meta.get_field('status').choices),label='Estado')
    start=forms.DateField(required=False,label='Desde',widget=forms.DateInput(attrs={'type':'date'}))
    end=forms.DateField(required=False,label='Hasta',widget=forms.DateInput(attrs={'type':'date'}))
    def clean(self):
        data=super().clean()
        if data.get('start') and data.get('end') and data['start']>data['end']: self.add_error('end','La fecha final debe ser posterior a la inicial.')
        return data

class FollowUp(forms.ModelForm):
    response=forms.CharField(required=False,max_length=6000,label="Respuesta o resumen interno",widget=forms.Textarea(attrs={"rows":3}))
    note=forms.CharField(required=False,max_length=4000,label='Nota interna',widget=forms.Textarea(attrs={'rows':4,'placeholder':'Registra lo conversado, próximos pasos o acuerdos con el solicitante.'}))
    version=forms.CharField(widget=forms.HiddenInput)
    class Meta:
        model=Submission
        fields=['status','assigned_to','response','approved']
        labels={'status':'Estado','assigned_to':'Responsable','response':'Respuesta o resumen interno','approved':'Publicar comentario en el landing'}
        widgets={'response':forms.Textarea(attrs={'rows':3})}
    def __init__(self,*args,**kwargs):
        super().__init__(*args,**kwargs)
        self.fields['assigned_to'].queryset=get_user_model().objects.filter(is_staff=True,is_active=True).order_by('username')
        self.fields['assigned_to'].empty_label='Sin asignar'
        self.initial['version']=self.instance.updated_at.isoformat()
        if self.instance.kind!='testimonial': del self.fields['approved']

@portal_access
@require_http_methods(['GET','POST'])
def dashboard(request):
    # Keep previously supported local POST integrations working.
    if request.method=='POST':
        from .views import management
        return management(request)
    rows=visible_submissions(request.user)
    counts=dict(rows.values('kind').annotate(n=Count('pk')).values_list('kind','n'))
    today=timezone.localdate(); start=today-timedelta(days=13)
    per_day=dict(rows.filter(created_at__date__gte=start).annotate(day=TruncDate('created_at')).values('day').annotate(n=Count('pk')).values_list('day','n'))
    maximum=max(per_day.values(),default=1) or 1
    chart=[dict(day=start+timedelta(days=i),count=per_day.get(start+timedelta(days=i),0),height=round(per_day.get(start+timedelta(days=i),0)/maximum*100)) for i in range(14)]
    status_counts=dict(rows.values('status').annotate(n=Count('pk')).values_list('status','n'))
    total=rows.count()
    stages=[dict(value=value,label=label,count=status_counts.get(value,0),percent=round(status_counts.get(value,0)/max(total,1)*100)) for value,label in Submission._meta.get_field('status').choices]
    return render(request,'portal/dashboard.html',shared(request,active='home',title='Resumen general',counts=counts,total=total,pending=rows.filter(status='new').count(),scheduled=rows.filter(status='scheduled').count(),review=rows.filter(kind='testimonial',approved=False).count(),chart=chart,stages=stages,recent=rows.select_related('assigned_to')[:6],activities=Activity.objects.filter(submission__in=rows).select_related('author','submission').order_by('-created_at')[:5]))

@portal_access
@require_GET
def inbox(request):
    form=Filters(request.GET); rows=visible_submissions(request.user).select_related('assigned_to')
    if form.is_valid():
        data=form.cleaned_data
        for key in ['kind','status']:
            if data.get(key): rows=rows.filter(**{key:data[key]})
        if data.get('q'):
            q=data['q']; rows=rows.filter(Q(name__icontains=q)|Q(email__icontains=q)|Q(company__icontains=q)|Q(reference__icontains=q))
        if data.get('start'): rows=rows.filter(created_at__date__gte=data['start'])
        if data.get('end'): rows=rows.filter(created_at__date__lte=data['end'])
    else: rows=rows.none()
    params=request.GET.copy(); params.pop('page',None)
    kind=request.GET.get('kind','')
    return render(request,'portal/inbox.html',shared(request,title=dict(Submission.Kind.choices).get(kind,'Todas las solicitudes'),active=kind or 'inbox',form=form,page=Paginator(rows,12).get_page(request.GET.get('page')),query=params.urlencode()))

@portal_access
@require_http_methods(['GET','POST'])
def detail(request,pk):
    row=get_object_or_404(visible_submissions(request.user).select_related('assigned_to'),pk=pk)
    form=FollowUp(request.POST or None,instance=row)
    if request.method=='POST':
        if not request.user.has_perm('portal.change_submission'): raise PermissionDenied
        if form.is_valid():
            with transaction.atomic():
                current=Submission.objects.select_for_update().get(pk=pk)
                if form.cleaned_data['version']!=current.updated_at.isoformat():
                    form.add_error(None,'Otra persona actualizó este registro. Recarga la página antes de guardar; conserva tu nota.')
                else:
                    changes=[]
                    for field in ['status','assigned_to','response','approved']:
                        if field in form.changed_data:
                            old=getattr(current,field); new=form.cleaned_data[field]
                            if field=='status': changes.append(f'Estado: {current.get_status_display()} → {dict(current._meta.get_field("status").choices)[new]}.')
                            elif field=='assigned_to': changes.append(f'Responsable: {old or "Sin asignar"} → {new or "Sin asignar"}.')
                            elif field=='approved': changes.append('Comentario aprobado para publicación.' if new else 'Comentario retirado de publicación.')
                            else: changes.append('Resumen interno actualizado.')
                            setattr(current,field,new)
                    note=form.cleaned_data['note']
                    if changes or note:
                        current.save()
                        Activity.objects.create(submission=current,author=request.user,note=' '.join(changes)+ ('\n'+note if note else ''))
                        messages.success(request,'Seguimiento guardado correctamente.')
                    else: messages.info(request,'No había cambios para guardar.')
                    return redirect('portal-detail',pk=pk)
    labels={'nombre':'Nombre','name':'Nombre','dni':'Documento','domicilio':'Domicilio','telefono':'Teléfono','email':'Correo','empresa':'Empresa','colaboradores':'Colaboradores','mensaje':'Interés / mensaje','tipoBien':'Bien o servicio','monto':'Monto (S/)','descBien':'Descripción del bien o servicio','tipoReclamo':'Tipo de manifestación','descReclamo':'Detalle del reclamo','pedido':'Pedido del consumidor','representante':'Representante','menor':'Menor de edad','contact':'Dato de contacto','message':'Mensaje','role':'Cargo','clinic':'Organización','stars':'Valoración','acepto':'Solicitud de contacto','autoriza':'Confirmación de registro','consent':'Consentimiento'}
    fields=[{'label':labels.get(k,k),'value':('Sí' if v else 'No') if isinstance(v,bool) else v} for k,v in row.payload.items() if k in labels and v not in ['',None]]
    return render(request,'portal/detail.html',shared(request,title='Detalle y seguimiento',active=row.kind,row=row,form=form,fields=fields,activities=row.activities.select_related('author').order_by('-created_at')))

@portal_access
@require_GET
def staff_receipt(request,pk):
    from .views import receipt
    row=get_object_or_404(visible_submissions(request.user),pk=pk,kind='complaint')
    response=HttpResponse(receipt(row),content_type='text/plain; charset=utf-8')
    response['Content-Disposition']=f'attachment; filename="{row.reference}.txt"'
    return response
