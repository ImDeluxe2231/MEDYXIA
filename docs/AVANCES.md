# Avances

## 2026-09-16
- Acordada arquitectura React + Tailwind CSS / Django / PostgreSQL.
- Creada estructura en Videos/MEDYXIA.
- Conservado ZIP original y extraído frontend.
- Pendiente: instalar dependencias, ejecutar frontend y crear backend Django.

## Frontend funcionando — 2026-09-16
- Dependencias instaladas localmente; React y React DOM declarados explícitamente.
- Vite 6.4.3 y React Router 7.18.4: npm audit reporta 0 vulnerabilidades en esta instalación.
- Título confirmado por el usuario: Medyxia. Idioma HTML español y descripción actualizada.
- Conservados diseño, imágenes, colores y tipografías de la exportación.
- Ajustada jerarquía de portada, cabecera móvil, etiquetas de campos, foco visible y reducción de movimiento CSS.
- Solicitar una demo abre el formulario y conserva el correo introducido.
- Formulario de demo adaptado a una columna en móvil.
- Eliminadas confirmaciones falsas de envío de demo y registro de reclamos.
- Compilación final npm run build: correcta, sin advertencias de compilación.
- Vista compilada revisada en navegador: escritorio y 390 x 844; sin desbordamiento horizontal en móvil; apertura/cierre de menú y modal comprobados.
- Consola de la vista final: sin errores capturados.
- Restricción del entorno: npm run dev falla al optimizar dependencias porque esbuild no puede leer un directorio antecesor. Vista compilada operativa en http://127.0.0.1:5173. No se ha verificado npm run dev fuera del entorno restringido.
- Pendiente: revisar todas las secciones, enlaces del footer, accesibilidad de modales, testimonios editables locales y contenido comercial con la empresa.
- No se ha instalado Django ni conectado base de datos. Formularios sin envío real.

## Animaciones e interacciones — 2026-09-16
- Carrusel principal: fundido de 700 ms y desplazamiento de texto/visual con utilidades Tailwind.
- Rotación cada 6 segundos cuando está visible; pausa por puntero, foco, pestaña oculta o botón.
- Botones etiquetados, indicadores, flechas de teclado y gesto horizontal implementado (gesto pendiente de prueba en dispositivo táctil real).
- Preferencia de movimiento reducido respetada; botón permite activar fundido y rotación del carrusel explícitamente sin cambiar ajustes del sistema.
- Entradas de portada y secciones al desplazarse con clases Tailwind y keyframe CSS propio, sin nuevas dependencias.
- Ajustada distribución del carrusel para móvil y áreas táctiles de controles.
- Verificación: compilación correcta; cambio manual y automático observados; 390 px sin desbordamiento horizontal; sin errores de consola capturados.
- Navegador de prueba reporta prefers-reduced-motion: reduce. Para ver reproducción allí, pulsar Activar movimiento del carrusel (▶), retirar el puntero y sacar el foco de sus controles. La reproducción se pausa fuera de vista.
- Falta revisar las demás animaciones del prototipo, gestos táctiles reales y transiciones en navegadores con movimiento normal.

## Ajuste solicitado de movimiento
- Eliminado el símbolo ▶ y la activación previa del carrusel.
- Movimiento habilitado directamente en esta landing según petición del usuario; no se modificaron ajustes de Windows.
- Sustituido el control por texto discreto Pausar/Continuar.
- Retiradas las reglas que anulaban las transiciones en este frontend.
- Compilación correcta; navegador confirma transición de 0.7 s, cambio de diapositiva y ausencia de ▶.

- Eliminado por completo Pausar/Continuar por solicitud del usuario. Carrusel automático cada 6 segundos, sin pausa por cursor, foco o gesto; solo se suspende con pestaña oculta. Compilación verificada.


## Backend y formularios funcionales — 17/09/2026
- Retomado trabajo sin sustituir la landing ni alterar el carrusel automático.
- Django 5.2.17 instalado en entorno virtual; base local SQLite con migraciones; configuración PostgreSQL preparada.
- APIs para demos, reclamos, contactos de Maya y testimonios. Validación de servidor, CSRF e identificadores para evitar duplicados.
- Libro reemplazado por componente con validación de tres pasos y bloqueo de saltos; registra código y constancia privada descargable.
- Panel privado /gestion/ con indicadores reales, búsqueda, filtros, estados y notas; administración /admin/.
- Correos exclusivamente locales en backend/local-emails. Ningún correo externo enviado.
- Formularios de demo, reclamo, chat y comentarios probados desde navegador con datos ficticios; persistencia comprobada.
- Comentarios sometidos a moderación; páginas informativas administrables con borradores sin publicar.
- Arranque documentado y script INICIAR-MEDYXIA.cmd añadido.
- Pendientes externos: textos legales y comerciales aprobados, PostgreSQL y despliegue real. Pantallas clínicas conservadas como demostración.

## 17/09/2026 — Organización visual y movimiento
- Nueva presentación de seis módulos, con tipografía legible, tarjetas uniformes y solicitud de demo contextualizada.
- Fotografía de Nappy/Unsplash guardada localmente; fuente documentada en IMAGENES.md.
- Animaciones de entrada escalonadas, iconos interactivos y movimiento suave del panel ilustrativo principal.
- Servicios con texto más legible, botones de consulta y distribución adaptable del bloque de contacto.
- Valores corporativos movidos después de servicios para mantener agrupada la oferta.
- Menú compacto hasta 1280 px para evitar saturación en tablets.
- Verificación: compilación Vite correcta; landing, API de salud y fotografía devuelven HTTP 200. Sin prueba visual de navegador en esta etapa.
- Se conserva el carrusel automático y su primer botón abre el formulario de demo.

## 17/09/2026 — Revisión funcional del recorrido comercial
- Se verificaron en navegador los 6 módulos, 8 servicios y 3 opciones de planes: todos abren la solicitud con el interés correspondiente.
- Se conectaron los planes al formulario local, con diálogo accesible y cierre por Escape.
- El panel /gestion/ muestra el interés/mensaje de cada solicitud directamente en la tarjeta.
- Tres demos ficticias de QA se guardaron desde el navegador: módulo, plan y servicio móvil. El plan se pasó a Demo agendada con una nota; persistencia confirmada en SQLite.
- Reclamo ficticio MED-REC-A577DD753B0744F7: se comprobaron campos obligatorios, bloqueo al saltar pasos, guardado y enlace de constancia. La descarga privada por sesión está cubierta por las pruebas del backend; no se verificó la descarga del archivo desde el navegador en esta etapa.
- Corregido contraste de errores y paso activo del libro en modo oscuro; revisado visualmente a 390 px. Landing sin desbordamiento horizontal a 390 y 1440 px.
- Verificados primer CTA del carrusel, menú/contacto, cambio de categorías de FAQ y aviso de privacidad pendiente.
- Compilación final correcta y 21 pruebas del backend aprobadas durante la revisión. Sin errores de consola en la comprobación final.
- Correo filebased confirmado; sin notificaciones pendientes. No se enviaron mensajes ni correos externos.
- Continúan pendientes la aprobación del contenido comercial/legal y la preparación de producción. Esta revisión no valida como reales las cifras o testimonios del diseño.

## Portal administrativo propio — revisión final 22/09/2026
- Acceso privado con interfaz Medyxia, resumen de indicadores reales, gráfico de 14 días y actividad reciente.
- Bandeja con búsqueda, filtros y paginación; fichas con información original, responsable, estado y notas auditadas.
- Moderación de comentarios, constancia de reclamos y permisos de lectura/edición; protección frente a actualizaciones concurrentes.
- Conservados SQLite, formularios públicos y correos locales. Sin instalar dependencias nuevas.
- Compilación correcta y 30 pruebas aprobadas durante la implementación. Revisión móvil final de la ficha a 390 px sin desbordamiento horizontal.
- Guía de acceso y alcance en PORTAL-ADMINISTRATIVO.md. Producción continúa pendiente.

## 22/09/2026 — Landing centrada en el producto ocupacional

- Reorganizada la portada para presentar primero el Sistema de Salud Ocupacional, su recorrido de atención y seis capturas reales de la interfaz suministradas por el usuario. Los datos de las capturas son ficticios, según su confirmación.
- Galería por módulos con selección manual y rotación automática cada 8 segundos, sin controles visibles de pausa o reproducción. Cada módulo permite solicitar una demo contextualizada y ampliar la captura.
- Incorporadas secciones breves para centros de salud, equipo médico y empresas; servicios TI separados como oferta secundaria; preguntas frecuentes y llamada final a la demostración.
- Retirados del recorrido público el carrusel genérico, cifras/testimonios no aprobados, bloques repetidos y planes sin propuesta comercial confirmada. La landing pública se simplificó; el portal administrativo y la base SQLite existentes se conservaron.
- Verificados en navegador la vista móvil de 390 px, el modo oscuro, la selección de módulos, la validación del Libro de Reclamaciones y la apertura de consultas TI con el interés precargado.
- Una solicitud ficticia de demo quedó registrada mediante el formulario público en la base local. Compilación Vite correcta y 30 pruebas Django aprobadas. Los correos siguen siendo archivos locales.
- El sitio continúa en etapa de pruebas: `noindex` permanece activo y los textos de privacidad/términos siguen pendientes de aprobación para publicación.

## 22/09/2026 — Restauración solicitada de la landing extensa

- La simplificación anterior quedó sustituida. Se restauró la composición extensa del diseño original guardado en `referencia/MEDYXIA.zip`: portada, carrusel de presentación, transformación, módulos, misión, visión, valores, ocho servicios TI, planes, preguntas, chat, WhatsApp y pie de página con dirección y redes sociales.
- La galería de seis capturas del sistema ocupacional se conservó e integró después de los módulos clínicos. Rota automáticamente y permite seleccionar pantallas, ampliar la imagen y solicitar una demostración.
- Se sustituyó el bloque de empresas ficticias por sectores atendidos; cada tarjeta abre la consulta con el sector indicado. Los comentarios públicos provienen exclusivamente de registros aprobados desde el portal. El formulario guarda nuevos comentarios en SQLite para moderación.
- El formulario de demo, los planes y el Libro de Reclamaciones vuelven a usar el backend local; el chat guarda consultas reales en SQLite en lugar de confirmar un envío simulado. Se quitaron afirmaciones de resultados, tiempos de servicio y cumplimiento que no estaban verificadas.
- Los enlaces del pie llevan a secciones reales o abren privacidad, términos y reclamos. LinkedIn, Instagram, Facebook, WhatsApp y la dirección de Cañete permanecen visibles.
- La versión inmediatamente anterior quedó respaldada en `frontend/src/pages/Landing-reorganizada-backup.tsx` para comparación. Este respaldo no se utiliza al compilar la página.
- Verificación: compilación Vite y 30 pruebas Django correctas; navegación y galería revisadas a 390 px sin desbordamiento; comentario ficticio guardado con moderación y plan conectado al formulario. Producción y textos legales siguen pendientes.
