from datetime import timedelta

from django.core.management.base import BaseCommand
from django.utils import timezone

from portal.models import RateLimitBucket


class Command(BaseCommand):
    help = 'Elimina contadores de seguridad vencidos.'

    def handle(self, *args, **kwargs):
        count, _ = RateLimitBucket.objects.filter(created_at__lt=timezone.now() - timedelta(days=2)).delete()
        self.stdout.write(f'Contadores eliminados: {count}')
