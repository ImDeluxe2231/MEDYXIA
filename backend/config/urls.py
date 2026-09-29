from django.contrib import admin
from django.urls import path
from portal import views, management_views as portal
privacy_path=path('privacidad/',views.privacy_page,name='privacy-policy')
urlpatterns=[path('gestion/',portal.dashboard,name='portal-home'),path('gestion/ingresar/',portal.PortalLogin.as_view(),name='portal-login'),path('gestion/salir/',portal.PortalLogout.as_view(),name='portal-logout'),path('gestion/solicitudes/',portal.inbox,name='portal-inbox'),path('gestion/solicitudes/<int:pk>/',portal.detail,name='portal-detail'),path('gestion/solicitudes/<int:pk>/constancia/',portal.staff_receipt,name='portal-staff-receipt'),path('api/contact/',views.contact),path('api/receipts/<str:reference>/',views.receipt_download),path('admin/',admin.site.urls),path('api/csrf/',views.csrf),path('api/health/',views.health),path('api/demo/',views.demo),path('api/complaints/',views.complaint),path('api/testimonials/',views.testimonials),path('api/content/<slug:slug>/',views.content)]

# Local integrated preview. Production serves compiled assets through its web server.
urlpatterns.append(privacy_path)
urlpatterns += [path('terminos/',views.terms_page,name='terms'),path('cookies/',views.cookies_page,name='cookies')]
urlpatterns += [path('robots.txt',views.robots_txt,name='robots-txt'),path('sitemap.xml',views.sitemap_xml,name='sitemap-xml')]
from django.conf import settings
from django.http import FileResponse
from django.urls import re_path
from django.views.static import serve
if settings.DEBUG:
    frontend=settings.BASE_DIR.parent/'frontend'/'dist'
    def index(request): return FileResponse((frontend/'index.html').open('rb'),content_type='text/html')
    urlpatterns += [path('',index),re_path(r'^assets/(?P<path>.*)$',serve,{'document_root':frontend/'assets'})]
