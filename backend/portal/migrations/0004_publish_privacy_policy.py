from django.db import migrations


POLICY = """Vigente desde el 23 de septiembre de 2026.

1. ¿Quién es responsable de tus datos?
Medyxia Tecnología en Salud E.I.R.L. (RUC 20611256489), con domicilio en Av. Mariscal Benavides 138, San Vicente, Cañete, Perú, es responsable de los datos personales que recibe mediante este sitio web. Puedes escribirnos a medyxia.tecnosalud@gmail.com o contactarnos al +51 933 231 597.

2. ¿A qué información se aplica esta política?
Esta política cubre los formularios públicos de solicitud de demostración y consulta de planes, las conversaciones del asistente Maya cuando el visitante proporciona datos para que lo contacten, el Libro de Reclamaciones virtual y el envío de testimonios. No regula las historias clínicas ni los datos de pacientes tratados dentro de una instalación contratada del sistema de salud ocupacional: ese tratamiento requiere información y acuerdos específicos entre Medyxia y cada institución cliente.

3. ¿Qué datos recibimos y para qué los usamos?
• Solicitudes de demostración o planes: nombre, correo, empresa, teléfono, número de colaboradores si lo indicas y mensaje. Los usamos para responder, coordinar una demostración y dar seguimiento a tu interés en el servicio.
• Chatbot y consultas: consulta escrita, nombre y correo o número de WhatsApp. Los usamos para responder y permitir que el equipo comercial continúe la conversación. Maya ofrece respuestas automatizadas a preguntas frecuentes, pero la atención y el seguimiento de solicitudes corresponde al equipo de Medyxia; no se toman decisiones comerciales o legales únicamente mediante un perfil automatizado.
• Libro de Reclamaciones: nombre, documento de identidad, domicilio, teléfono, correo, datos del bien o servicio, monto si lo indicas, detalle del reclamo o queja, pedido y, si corresponde, datos del representante de un menor. Los usamos para registrar, atender y conservar el reclamo conforme a las obligaciones aplicables.
• Testimonios: nombre, cargo, clínica, opinión y calificación. Los revisamos antes de publicar. Solo publicamos el testimonio y esos datos si marcas la autorización correspondiente; puedes pedir que retiremos la publicación.
• Datos técnicos de navegación: la sesión y los mecanismos de seguridad pueden tratar identificadores de sesión, dirección IP y registros técnicos necesarios para operar y proteger el sitio. El sistema usa cookies técnicas de sesión y protección contra solicitudes no autorizadas.

No incluyas diagnósticos, resultados médicos ni historias clínicas de pacientes en los campos de texto libre de este sitio. Si los incluyes por error, escríbenos para solicitar su revisión o supresión cuando corresponda.

4. Carácter de los datos y fundamento del tratamiento
Los campos señalados como obligatorios son necesarios para tramitar el formulario elegido; los demás son facultativos. Si no proporcionas los datos obligatorios, no podremos registrar o responder esa solicitud. Al marcar la casilla de un formulario de demo, reclamo o testimonio, autorizas el tratamiento indicado en ella y descrito aquí. Los reclamos también se tratan para cumplir obligaciones legales. No usamos el envío de un formulario como autorización general para campañas publicitarias, ni vendemos tus datos personales.

5. ¿Dónde se guardan y quién puede acceder?
Los registros se almacenan en la base de datos de solicitudes de Medyxia y pueden consultarlos únicamente las personas autorizadas del portal administrativo, según sus funciones. Los proveedores técnicos de alojamiento, correo y mantenimiento que sean necesarios para operar el sitio podrán actuar por cuenta de Medyxia bajo las condiciones que correspondan. Podemos comunicar datos a una autoridad cuando exista una obligación legal. Si un testimonio es aprobado, los datos autorizados se muestran públicamente en la web.

El alojamiento público definitivo aún debe definirse antes del lanzamiento. Antes de contratarlo y activar la web pública, Medyxia actualizará esta política con la identidad de los encargados pertinentes y cualquier flujo internacional de datos personales que resulte de esa contratación. Por ahora, la vista local de desarrollo utiliza una base de datos y correo de prueba. El contenido de formularios no se envía a las redes sociales por el solo hecho de usar este sitio.

6. ¿Durante cuánto tiempo conservamos los datos?
Las solicitudes comerciales y consultas se conservarán hasta 24 meses después del último contacto, salvo que exista una relación contractual, una solicitud de supresión procedente o una obligación de conservarlas por más tiempo. La información del Libro de Reclamaciones se conserva al menos dos años desde su presentación y, de ser necesario, durante el trámite de un procedimiento relacionado. Los testimonios publicados se mantienen mientras siga vigente la autorización o hasta que solicites su retiro, sin perjuicio de las copias que deban conservarse por una obligación legal. Los registros técnicos y las cookies de sesión se mantienen únicamente durante el tiempo necesario para la operación y seguridad del sitio.

7. Tus derechos
Puedes solicitar acceso, rectificación, cancelación o supresión y oposición respecto de tus datos personales, así como revocar el consentimiento cuando corresponda. Envía tu solicitud a medyxia.tecnosalud@gmail.com con el asunto «Datos personales», indicando tu nombre, el derecho que deseas ejercer y una forma de responderte. Podemos pedir información razonable para verificar tu identidad sin solicitarte datos que no sean necesarios. También puedes acudir ante la Autoridad Nacional de Protección de Datos Personales si consideras que tus derechos no fueron atendidos.

8. Cookies, recursos externos y enlaces
Este sitio utiliza cookies técnicas para la sesión y la seguridad de los formularios. Actualmente carga fuentes de Google Fonts y algunas imágenes de Unsplash; al cargarse esos recursos, sus proveedores pueden recibir datos técnicos como tu dirección IP. Los enlaces a WhatsApp y redes sociales te llevan a servicios externos con sus propias políticas de privacidad. La política de cookies detallada se publicará antes de incorporar herramientas de medición o publicidad que no sean estrictamente necesarias.

9. Seguridad y cambios
Aplicamos controles de acceso al portal administrativo, protección de formularios y otras medidas técnicas y organizativas proporcionales al tratamiento. Ningún sistema conectado a internet puede prometer seguridad absoluta. Publicaremos en esta página los cambios materiales de la política con su nueva fecha de vigencia y, cuando corresponda, solicitaremos nuevamente tu consentimiento.

Esta política informa sobre los formularios y la navegación del sitio público de Medyxia. Para preguntas sobre el tratamiento de datos, escribe a medyxia.tecnosalud@gmail.com."""


def publish(apps, schema_editor):
    ContentPage = apps.get_model('portal', 'ContentPage')
    page, created = ContentPage.objects.get_or_create(
        slug='privacidad',
        defaults={'title': 'Política de privacidad', 'body': POLICY, 'published': True},
    )
    if not created and (not page.body.strip() or page.body.strip() == 'Pendiente de contenido aprobado por Medyxia.'):
        page.title = 'Política de privacidad'
        page.body = POLICY
        page.published = True
        page.save(update_fields=['title', 'body', 'published', 'updated_at'])


class Migration(migrations.Migration):
    dependencies = [('portal', '0003_ratelimitbucket')]
    operations = [migrations.RunPython(publish, migrations.RunPython.noop)]
