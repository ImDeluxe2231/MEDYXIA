import secrets
from django.conf import settings
from django.core.management.base import BaseCommand,CommandError
from django.contrib.auth import get_user_model
from portal.models import ContentPage
class Command(BaseCommand):
    help='Preparar administrador y borradores locales; no utilizar en producción.'
    def handle(self,*args,**kwargs):
        if not settings.DEBUG:raise CommandError('Solo disponible en entorno local.')
        User=get_user_model()
        if not User.objects.filter(username='medyxia_local').exists():
            password=secrets.token_urlsafe(24)
            User.objects.create_superuser('medyxia_local','admin@example.test',password)
            (settings.BASE_DIR/'.local-admin.txt').write_text('ACCESO SOLO PARA PRUEBAS LOCALES\nURL: http://127.0.0.1:8000/admin/\nUsuario: medyxia_local\nContraseña: '+password+'\n',encoding='utf-8')
        for slug,title in [('privacidad','Política de privacidad'),('terminos','Términos de servicio'),('cookies','Información de cookies'),('dpia','Información sobre protección de datos'),('blog','Blog técnico'),('api','Documentación de integraciones'),('estado','Estado de servicios')]:
            ContentPage.objects.get_or_create(slug=slug,defaults={'title':title,'body':'Pendiente de contenido aprobado por Medyxia.','published':False})
        self.stdout.write('Administrador local preparado. Credenciales en backend/.local-admin.txt. Borradores preparados sin publicar.')
