from django.conf import settings
from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand, CommandError


class Command(BaseCommand):
    help = 'Comprueba que las opciones locales de prueba no se usen en producción.'

    def handle(self, *args, **kwargs):
        errors = []
        if settings.DEBUG:
            errors.append('DJANGO_DEBUG debe ser false.')
        if len(settings.SECRET_KEY) < 40 or settings.SECRET_KEY == 'GENERAR_UN_SECRETO_LOCAL':
            errors.append('DJANGO_SECRET_KEY debe ser una clave nueva y aleatoria.')
        if settings.DATABASES['default']['ENGINE'].endswith('sqlite3'):
            errors.append('Configura la base de datos de producción en vez de SQLite local.')
        if settings.EMAIL_BACKEND.endswith('filebased.EmailBackend'):
            errors.append('Configura SMTP para que los avisos lleguen al equipo.')
        if (settings.BASE_DIR / '.local-admin.txt').exists():
            errors.append('No despliegues backend/.local-admin.txt.')
        if get_user_model().objects.filter(username='medyxia_local').exists():
            errors.append('Crea cuentas administrativas nuevas; no publiques medyxia_local.')
        if all(host in {'localhost', '127.0.0.1'} for host in settings.ALLOWED_HOSTS):
            errors.append('Configura DJANGO_ALLOWED_HOSTS con el dominio público.')
        if errors:
            raise CommandError('Publicación detenida:\n- ' + '\n- '.join(errors))
        self.stdout.write(self.style.SUCCESS('Configuración básica de publicación comprobada.'))
