from django.conf import settings
from django.contrib.auth.backends import ModelBackend


class MedyxiaBackend(ModelBackend):
    """Local bootstrap credentials cannot authenticate on a published site."""

    def authenticate(self, request, username=None, password=None, **kwargs):
        if not settings.DEBUG and username and username.casefold() == 'medyxia_local':
            return None
        return super().authenticate(request, username=username, password=password, **kwargs)

    def get_user(self, user_id):
        user = super().get_user(user_id)
        if user and not settings.DEBUG and user.username.casefold() == 'medyxia_local':
            return None
        return user
