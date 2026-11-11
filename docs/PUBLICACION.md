# Publicación de Medyxia

Esta guía prepara el sitio para un dominio `.com`. Sustituye `tudominio.com` por el dominio real cuando esté contratado; no publiques estas direcciones de ejemplo.

## Sitio público y buscadores

1. Compila el frontend con `npm run build` dentro de `frontend/` y sirve el contenido de `frontend/dist/` desde la raíz del dominio público mediante HTTPS.
2. Configura el servidor para entregar `index.html` en las rutas del frontend. Envía `/api/`, `/gestion/`, `/admin/`, `/privacidad/`, `/terminos/`, `/cookies/`, `/robots.txt` y `/sitemap.xml` al backend Django y publica sus archivos estáticos. El portal administrativo requiere autenticación y debe mantener su indicación `noindex`.
3. Comprueba desde Internet que `https://tudominio.com/robots.txt` y `https://tudominio.com/sitemap.xml` responden correctamente. El sitemap lo genera Django con la URL de la petición y solo incluye la portada y las páginas legales publicadas. La página pública usa `index, follow`; verifica que el servidor o CDN no añadan un encabezado `X-Robots-Tag: noindex`.
4. Cuando se conozca el dominio exacto y la URL pública preferida (`www` o sin `www`), añade una URL canónica y redirige la otra variante al dominio preferido. Registra el dominio en Google Search Console, verifica la propiedad y envía el sitemap. Usa la inspección de URL para comprobar el rastreo; la indexación no es inmediata ni está garantizada.

## Información legal y cookies

Para una vista estática en Netlify, las páginas `/privacidad/`, `/terminos/` y `/cookies/` deben estar dentro de `frontend/dist/`. Sus archivos fuente están en `frontend/public/` y Vite los copia al compilar. Si se modifica alguno de esos textos en Django, ejecuta `backend/.venv/Scripts/python.exe backend/export_legal_pages.py` desde la raíz del proyecto y luego `npm run build` dentro de `frontend/` antes de volver a publicar `frontend/dist/`. El enlace «Protección de datos» lleva a la política de privacidad.

Netlify sirve estas páginas estáticas, pero no ejecuta Django. Los formularios, el asistente y el portal administrativo necesitan el backend de producción y una configuración de API accesible desde el frontend.

Los enlaces del pie muestran la política de privacidad, los términos y la información de cookies publicados. Blog, documentación API y estado presentan una pestaña «Próximamente» hasta que exista contenido verificado. El aviso inicial explica que actualmente solo hay cookies técnicas de sesión y seguridad; no hay categorías opcionales de analítica o publicidad que se puedan aceptar o rechazar. Si se incorpora una herramienta de ese tipo, hay que actualizar la política y añadir una elección efectiva antes de activarla.

Antes de abrir el dominio, confirma que los términos publicados coinciden con las condiciones comerciales reales y que la política de privacidad identifica al proveedor de alojamiento y cualquier transferencia internacional que corresponda. Revisar ambos textos con asesoría legal es prudente antes de recibir formularios públicos.

## Backend de producción

Configura las variables de entorno del servidor sin guardar secretos en el repositorio. Como mínimo: `DJANGO_DEBUG=false`, `DJANGO_SECRET_KEY` aleatoria, `DJANGO_ALLOWED_HOSTS=tudominio.com,www.tudominio.com`, `DJANGO_CSRF_ORIGINS=https://tudominio.com,https://www.tudominio.com`, la base de datos de producción y los ajustes de HTTPS. Ejecuta migraciones y `collectstatic` antes de abrir el sitio. Confirma que los formularios del landing llegan a la base de datos y se ven en `/gestion/solicitudes/`.

Antes de abrir el dominio, ejecuta `python manage.py check --deploy` y `python manage.py check_release` en el servidor. El segundo comando detiene la publicación si detecta opciones locales comunes; no sustituye una revisión de la infraestructura.

No copies `backend/.env`, `backend/db.sqlite3`, `backend/.local-admin.txt` ni `backend/local-emails/` al servidor. Crea usuarios nuevos con contraseñas únicas y concede solo los permisos necesarios. Las cuentas con permiso de cambiar solicitudes ven toda la bandeja; las de solo lectura ven únicamente las solicitudes que se les asignaron. Antes de abrir el portal al público, exige un segundo factor de autenticación mediante el proveedor de identidad o una integración MFA del servidor.

Las API y los accesos tienen límites en base de datos. Ejecuta `python manage.py migrate` antes de atender tráfico y programa `python manage.py prune_rate_limits` diariamente. Añade también límites en el proxy o WAF. Si Django recibe todas las peticiones desde una misma IP del proxy, configura `SECURITY_TRUSTED_PROXIES` con la IP exacta del proxy y haz que este sobrescriba `X-Real-IP` con la IP real del cliente. Nunca confíes en un encabezado enviado directamente por Internet.

Si el proxy termina TLS, prueba el acceso HTTPS al portal y a los formularios. Solo habilita `SECURE_PROXY_SSL_HEADER_ENABLED=true` cuando el proxy quite el `X-Forwarded-Proto` proporcionado por el cliente y establezca su propio valor. Configura en el servidor público una política `Content-Security-Policy` equivalente a la del backend, adaptada a los recursos del frontend; este último no recibe los encabezados de Django cuando se sirve como sitio estático. Verifica copias de seguridad, restauración, registros y permisos de archivos antes del lanzamiento.

Hay un ejemplo revisable para Nginx en `deploy/nginx.conf.example`. Es una plantilla para Linux, no una configuración activa: cambia dominio, rutas y certificados y valida `nginx -t`. En esa configuración, `SECURITY_TRUSTED_PROXIES=127.0.0.1` y `SECURE_PROXY_SSL_HEADER_ENABLED=true` solo son correctos cuando Nginx es el único proceso que puede conectarse a Django. La cuenta local `medyxia_local` queda rechazada por el backend de autenticación al usar `DJANGO_DEBUG=false`, incluso si se copiara por error la base de datos; de todas formas no debe migrarse esa cuenta ni sus credenciales.

## Correo real

El modo local usa `django.core.mail.backends.filebased.EmailBackend`: deja los mensajes en `backend/local-emails/` y no los entrega a Gmail. Para producción, configura `EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend`, `EMAIL_HOST=smtp.gmail.com`, `EMAIL_PORT=587`, `EMAIL_USE_TLS=true`, `EMAIL_HOST_USER=medyxia.tecnosalud@gmail.com`, `EMAIL_HOST_PASSWORD` con una contraseña de aplicación válida, `DEFAULT_FROM_EMAIL=medyxia.tecnosalud@gmail.com` y `COMPANY_EMAIL=medyxia.tecnosalud@gmail.com`. La cuenta de Google debe permitir contraseñas de aplicación; guarda ese secreto solo en el servidor.

Programa `python manage.py send_notifications` en el servidor, por ejemplo cada 1–5 minutos. El backend registra los avisos pendientes en la base de datos, pero con SMTP no los envía automáticamente en la petición web. Antes del lanzamiento, crea una solicitud de prueba, comprueba que aparece en el portal y verifica que el correo llegue al buzón real (incluida la carpeta de spam).

Los correos automáticos solo se dirigen a `COMPANY_EMAIL` y contienen el código del registro, no los datos personales del formulario. La persona obtiene la constancia del reclamo en pantalla; no se envía a una dirección sin verificar.
