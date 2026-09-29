@echo off
cd /d "%~dp0frontend"
call npm.cmd run build
if errorlevel 1 exit /b 1
cd /d "%~dp0backend"
.venv\Scripts\python.exe manage.py check
if errorlevel 1 exit /b 1
echo Abra http://127.0.0.1:8000 en su navegador.
.venv\Scripts\python.exe manage.py runserver 127.0.0.1:8000
