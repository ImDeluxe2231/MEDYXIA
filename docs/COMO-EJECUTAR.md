# Medyxia — pruebas locales integradas

## Abrir y arrancar en VS Code
Abrir C:\Users\brayh_w3ufdao\Videos\MEDYXIA.
En una terminal PowerShell situada en esa carpeta:

```powershell
.\INICIAR-MEDYXIA.cmd
```

Este comando compila React/Tailwind e inicia Django. No instala programas ni publica nada.
Abrir http://127.0.0.1:8000/.
Si el puerto ya está ocupado por el servidor de esta sesión, usar la página abierta o detener ese servidor con Ctrl+C antes de iniciar otro.
Después de editar el frontend, ejecutar `npm.cmd run build` dentro de frontend y recargar el navegador.
Para detener el servidor, usar Ctrl+C en su terminal.

## Administración y panel
- Panel: http://127.0.0.1:8000/gestion/
- Administración: http://127.0.0.1:8000/admin/
- Usuario y contraseña de prueba: archivo backend/.local-admin.txt (excluido de Git).
- El panel permite buscar, filtrar, cambiar estado y añadir notas.
- La administración muestra datos completos, responsables y seguimiento.
- Los comentarios nuevos no son públicos; aprobarlos desde la administración para que aparezcan en la landing después de recargar.
- Privacidad, términos y cookies están publicados en la base local. Blog, documentación API, estado e información adicional de protección de datos siguen como borradores y se muestran en una pestaña «Próximamente».

## Base de datos
Para estas pruebas se usa SQLite en backend/db.sqlite3: los registros persisten al cerrar la página y reiniciar el servidor.
La configuración de PostgreSQL está preparada en backend/.env.example, pero PostgreSQL no está instalado ni conectado.
La base actual contiene registros ficticios identificados como pruebas locales.
No borrar db.sqlite3 para reiniciar la web: eso eliminaría sus datos.

## Correos de prueba
El backend de correo es local. Los mensajes se escriben en backend/local-emails/; no salen por internet.
La tabla Notification conserva el estado y los intentos. Para reprocesar pendientes:

```powershell
cd backend
.\.venv\Scripts\python.exe manage.py send_notifications
```

## Pruebas
```powershell
cd backend
.\.venv\Scripts\python.exe manage.py test portal
```
Las pruebas usan una base temporal separada; no borran los registros locales.

## Python y dependencias
Django 5.2 está instalado en backend/.venv, creado con el runtime Python disponible de Codex.
En otra computadora instalar Python 3.12 o posterior compatible, crear su propio entorno virtual e instalar backend/requirements.txt.
No copiar .venv, .env, db.sqlite3, local-emails o .local-admin.txt a un repositorio público.

## Alcance real
Funcionan localmente demo, reclamos/quejas, contacto del chat, comentarios moderados y gestión privada.
El libro valida todos sus pasos, genera un código y permite descargar una constancia de texto en la sesión que lo registró.
Maya usa respuestas predefinidas y captura consultas: no es un servicio de IA conectado ni un operador humano.
Las pantallas clínicas importadas de Figma siguen siendo una demostración, separada del CRM comercial.
Los enlaces externos a WhatsApp, correo y redes conservan su función externa; las pruebas no enviaron mensajes a esos destinos.
La publicación real requiere contenidos aprobados, revisión del Libro de Reclamaciones, configuración del servidor, respaldo de datos y correo de producción.
