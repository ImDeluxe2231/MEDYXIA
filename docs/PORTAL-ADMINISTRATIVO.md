# Portal administrativo de Medyxia

## Entrar
1. Abre la carpeta MEDYXIA en VS Code y ejecuta ` .\INICIAR-MEDYXIA.cmd` desde su terminal.
2. Visita http://127.0.0.1:8000/gestion/ . Si no tienes sesión, se muestra el acceso privado.
3. Usa la cuenta local existente. Sus credenciales están en `backend/.local-admin.txt`; no publiques ese archivo.

## Trabajo diario
- Resumen: indicadores calculados con los registros de SQLite, gráfico de los últimos 14 días y actividad reciente. Se actualizan al cargar la página.
- Solicitudes: búsqueda por texto, filtros por tipo, estado y fechas, y paginación.
- Detalle: datos originales, responsable, estado, resumen interno y notas con autor y fecha.
- Seguimiento: pulsa Guardar seguimiento para registrar los cambios. Las notas no se envían al solicitante.
- Reclamaciones: ficha y constancia descargable para personal autorizado.
- Comentarios: un usuario con permiso de edición puede aprobar su publicación en el landing.
- Cerrar sesión: termina el acceso privado desde la cabecera.

## Acceso del equipo
El portal exige una cuenta activa de personal y el permiso `portal.view_submission`. Para gestionar registros se necesita además `portal.change_submission`. El acceso de lectura no permite guardar cambios. La administración técnica en /admin/ sirve para gestionar cuentas y permisos; su enlace en el portal solo aparece para superusuarios. No hay registro público de administradores.

## Arquitectura y estado
Landing: React, TypeScript y Tailwind CSS. Portal: plantillas Django con estilos compilados junto a Tailwind. Ambos usan el mismo backend Python/Django y la misma base SQLite; no son bases separadas ni pantallas con datos simulados en el código. Los registros actuales de QA son ficticios.

Los envíos de correo siguen siendo archivos locales en `backend/local-emails`. La base existente `backend/db.sqlite3` se conserva. Si modificas estilos, compila el frontend con `npm.cmd --prefix frontend run build` desde la raíz.

Antes de publicar: configurar infraestructura, PostgreSQL si se adopta, dominio/HTTPS, secretos, copias de seguridad, correo real y endurecimiento del acceso; aprobar contenido legal y comercial. Esta entrega funciona en entorno local y no equivale a un despliegue de producción.

## Verificación
30 pruebas del backend aprobadas durante la implementación: formularios, permisos, protección CSRF, seguimiento, prevención de sobrescritura de cambios concurrentes y moderación, entre otras. Compilación frontend correcta. Revisión visual del resumen y ficha en escritorio y móvil, además de guardado y filtros en navegador.
