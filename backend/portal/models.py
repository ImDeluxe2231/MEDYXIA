import uuid
from django.db import models
from django.conf import settings
class Submission(models.Model):
    class Kind(models.TextChoices):
        CONTACT='contact','Consulta de contacto'
        DEMO='demo','Solicitud de demo'
        COMPLAINT='complaint','Reclamo o queja'
        TESTIMONIAL='testimonial','Testimonio'
    request_id=models.UUIDField(default=uuid.uuid4,unique=True,editable=False)
    reference=models.CharField('Código',max_length=40,unique=True,editable=False)
    kind=models.CharField('Tipo',max_length=16,choices=Kind.choices)
    name=models.CharField('Nombre',max_length=150)
    email=models.EmailField('Correo',blank=True)
    company=models.CharField('Empresa',max_length=180,blank=True)
    payload=models.JSONField('Datos recibidos')
    status=models.CharField('Estado',max_length=20,choices=[('new','Nuevo'),('contacted','Contactado'),('scheduled','Demo agendada'),('resolved','Resuelto'),('closed','Cerrado')],default='new')
    assigned_to=models.ForeignKey(settings.AUTH_USER_MODEL,blank=True,null=True,on_delete=models.SET_NULL,verbose_name='Responsable')
    response=models.TextField('Respuesta / seguimiento',blank=True)
    approved=models.BooleanField('Publicar testimonio',default=False)
    created_at=models.DateTimeField('Fecha de registro',auto_now_add=True)
    updated_at=models.DateTimeField(auto_now=True)
    class Meta:
        ordering=['-created_at']
        verbose_name='solicitud'
        verbose_name_plural='solicitudes y reclamos'
    def __str__(self):return f'{self.reference} — {self.name}'
class Activity(models.Model):
    submission=models.ForeignKey(Submission,on_delete=models.CASCADE,related_name='activities')
    note=models.TextField('Nota')
    created_at=models.DateTimeField(auto_now_add=True)
    author=models.ForeignKey(settings.AUTH_USER_MODEL,null=True,on_delete=models.SET_NULL)
class Notification(models.Model):
    submission=models.ForeignKey(Submission,on_delete=models.CASCADE)
    recipient=models.EmailField()
    subject=models.CharField(max_length=200)
    body=models.TextField()
    sent_at=models.DateTimeField(null=True,blank=True)
    attempts=models.PositiveIntegerField(default=0)
    last_error=models.CharField(max_length=120,blank=True)
    class Meta:
        verbose_name='notificación'
        verbose_name_plural='notificaciones'
class ContentPage(models.Model):
    slug=models.SlugField(unique=True)
    title=models.CharField(max_length=180)
    body=models.TextField()
    published=models.BooleanField(default=False)
    updated_at=models.DateTimeField(auto_now=True)
    class Meta:
        verbose_name='página informativa'
        verbose_name_plural='páginas informativas'
    def __str__(self):return self.title

class RateLimitBucket(models.Model):
    # The HMAC key does not reveal an IP address or username in the database.
    key=models.CharField(max_length=64,primary_key=True)
    count=models.PositiveIntegerField(default=1)
    created_at=models.DateTimeField(auto_now_add=True,db_index=True)
