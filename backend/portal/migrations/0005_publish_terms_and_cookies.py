from django.db import migrations


TERMS = """Vigentes desde el 24 de septiembre de 2026.

1. Identificación y alcance
Este sitio es operado por Medyxia Tecnología en Salud E.I.R.L. (RUC 20611256489), con domicilio en Av. Mariscal Benavides 138, San Vicente, Cañete, Perú. Para consultas escribe a medyxia.tecnosalud@gmail.com. Estos términos regulan el uso del sitio público, sus formularios y el contenido informativo. La contratación y el uso de una instalación del software se rigen por la propuesta y el contrato que acuerden Medyxia y cada cliente.

2. Información sobre la plataforma y los planes
El sitio presenta funciones, módulos y planes de Medyxia. Las capturas y demostraciones pueden contener datos ficticios. Los precios mostrados para el Plan Básico (S/ 500.00 mensuales), Plan Profesional (S/ 650.00 mensuales) e Implementación (S/ 350.00 por única vez) se indican más IGV (18%). Antes de contratar, Medyxia debe confirmar por escrito el alcance, las condiciones comerciales, la disponibilidad y el precio total aplicable. Enviar el formulario «Consultar plan» o solicitar una demostración no crea una contratación ni genera un cobro.

3. Formularios y comunicación
Proporciona datos correctos y un medio de contacto al que tengas acceso. Usaremos lo enviado para responder la consulta, coordinar una demostración o atender el trámite elegido, según la Política de privacidad. El asistente virtual ofrece orientación automatizada y puede derivar una consulta al equipo; sus respuestas no sustituyen una propuesta comercial, una evaluación médica ni asesoría profesional. Evita incluir historias clínicas, diagnósticos o resultados de pacientes en campos de texto libre.

4. Uso permitido
Puedes consultar el contenido del sitio para conocer los servicios de Medyxia y comunicarte con la empresa. No intentes acceder a cuentas o datos ajenos, interferir con la operación del sitio, enviar contenido malicioso o usar los formularios para mensajes fraudulentos o automatizados. El acceso al portal administrativo corresponde exclusivamente a usuarios autorizados.

5. Contenido y enlaces externos
Los textos, diseños, marcas y recursos del sitio pertenecen a sus titulares. Su consulta no concede permiso para reutilizarlos comercialmente. Los enlaces a WhatsApp y redes sociales llevan a servicios de terceros con sus propias condiciones. Medyxia no controla el contenido ni la disponibilidad de esos servicios.

6. Disponibilidad y cambios
Medyxia procura mantener la información actualizada y el sitio disponible, pero puede realizar mantenimiento o corregir errores. Si una descripción o un precio del sitio difiere de una propuesta formal posterior, solicita aclaración antes de contratar. Los cambios de estos términos se publicarán aquí con una nueva fecha de vigencia y no alterarán retroactivamente las condiciones de un contrato ya celebrado.

7. Privacidad, reclamos y derechos
El tratamiento de datos personales se explica en la Política de privacidad y el uso de cookies en la Información de cookies. Puedes presentar una queja o reclamo mediante el Libro de Reclamaciones del sitio. Nada en estos términos limita los derechos que te reconoce la legislación peruana de protección al consumidor y de datos personales.

8. Contacto
Si tienes preguntas sobre el sitio o estos términos, escribe a medyxia.tecnosalud@gmail.com. Para una contratación, solicita la propuesta y revisa sus condiciones específicas antes de aceptarla."""


COOKIES = """Vigente desde el 24 de septiembre de 2026.

1. ¿Qué usa actualmente este sitio?
Medyxia utiliza cookies técnicas necesarias para mantener una sesión cuando corresponde y proteger los formularios frente a solicitudes no autorizadas. No hemos activado cookies propias de analítica, publicidad o personalización comercial en el sitio público. Por eso el aviso de cookies es informativo: no existe una categoría opcional que se pueda aceptar o rechazar en este momento.

2. Cookies técnicas
«csrftoken» ayuda a verificar el envío seguro de formularios y su vigencia depende de la configuración del navegador y del servidor. «sessionid» identifica una sesión cuando se necesita para funciones como la constancia privada de un reclamo o el acceso autorizado al portal; la sesión local caduca al cerrar el navegador o tras el periodo configurado por el servidor. Bloquear estas cookies puede impedir el envío de formularios, la descarga de constancias o el ingreso al portal.

3. Preferencia del aviso
Al cerrar el aviso guardamos únicamente en el almacenamiento local de este navegador la marca «medyxia.cookie-notice.v1» para no repetir el mensaje en cada visita. No la usamos para seguimiento ni la enviamos con las solicitudes al servidor. Puedes borrar los datos del sitio desde tu navegador para volver a ver el aviso.

4. Recursos y sitios externos
Algunas fuentes se cargan desde Google Fonts y algunas imágenes desde Unsplash. Sus servidores pueden recibir datos técnicos, como la dirección IP, al atender esas solicitudes; este aviso no controla el tratamiento que hagan esos proveedores. Los enlaces a redes sociales y WhatsApp abren servicios externos con sus propias políticas. No hemos integrado en el sitio público un píxel publicitario ni una herramienta de medición de visitas.

5. Control y cambios
Puedes gestionar o bloquear las cookies en la configuración del navegador, teniendo en cuenta que algunas funciones dejarán de operar. Si Medyxia incorpora en el futuro cookies opcionales, actualizará esta información y pedirá la elección correspondiente antes de utilizarlas. Para consultas escribe a medyxia.tecnosalud@gmail.com."""


def publish(apps, schema_editor):
    ContentPage = apps.get_model('portal', 'ContentPage')
    placeholder = 'Pendiente de contenido aprobado por Medyxia.'
    for slug, title, body in (
        ('terminos', 'Términos y condiciones', TERMS),
        ('cookies', 'Información de cookies', COOKIES),
    ):
        page, created = ContentPage.objects.get_or_create(
            slug=slug, defaults={'title': title, 'body': body, 'published': True}
        )
        if not created and (not page.body.strip() or page.body.strip() == placeholder):
            page.title = title
            page.body = body
            page.published = True
            page.save(update_fields=['title', 'body', 'published', 'updated_at'])

    privacy = ContentPage.objects.filter(slug='privacidad', published=True).first()
    if privacy:
        old = 'La política de cookies detallada se publicará antes de incorporar herramientas de medición o publicidad que no sean estrictamente necesarias.'
        new = 'La Información de cookies detalla las tecnologías técnicas utilizadas. Antes de incorporar herramientas de medición o publicidad opcionales, actualizaremos esa información y solicitaremos la elección correspondiente.'
        if old in privacy.body:
            privacy.body = privacy.body.replace(old, new)
            privacy.save(update_fields=['body', 'updated_at'])


class Migration(migrations.Migration):
    dependencies = [('portal', '0004_publish_privacy_policy')]
    operations = [migrations.RunPython(publish, migrations.RunPython.noop)]
