# Revisión funcional local

| Área | Estado |
|---|---|
| Carrusel | Automático, sin Pausar/Continuar ni ▶; conserva Tailwind y transiciones |
| Solicitar demo | API real, validación, guardado y código de seguimiento |
| Libro de Reclamaciones | Valida cada paso, bloquea saltos, revalida en servidor y guarda |
| Constancia | Texto descargable; acceso limitado a la sesión del registro |
| Chat Maya | Consulta y contacto se guardan; respuestas frecuentes predefinidas |
| Comentarios | Guardado con consentimiento y aprobación administrativa antes de publicación |
| Panel privado | Conteos de base local, búsqueda, filtros, estados y notas |
| Administración | Acceso con usuario y permisos; detalles, responsables, moderación y contenido |
| Footer | Destinos conectados a secciones, planes y contenidos administrables |
| Privacidad, términos y otros documentos | Estructura funcional; contenido pendiente de aprobación, sin inventar textos |
| Correos | Backend de archivos locales, sin envíos externos |
| PostgreSQL | Configuración preparada, no instalado/conectado; pruebas con SQLite |
| Sistema clínico del ZIP | Prototipo de demostración, no un sistema clínico operativo |

Pruebas manuales: continuar libro vacío, saltar al paso 3 vacío, completar primer paso, bloquear segundo paso vacío, guardar reclamo, guardar demo, capturar consulta de Maya y guardar comentario pendiente. Comprobación de persistencia desde Django.
Pruebas automatizadas: validación, consentimiento, duplicados, protección CSRF, permisos, privacidad de constancias, moderación, contenido no publicado, reintentos de notificación y límites por sesión.

Los textos comerciales y testimonios originales del ZIP no se han verificado como hechos de la empresa.
Referencia para la revisión del Libro de Reclamaciones antes de publicar: https://consumidor.gob.pe/libro-de-reclamaciones/ . La implementación local no equivale a una certificación legal.
