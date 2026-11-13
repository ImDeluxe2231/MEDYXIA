# Cobertura de pruebas y SonarQube Cloud

El proyecto genera cobertura del backend Django mediante coverage.py. El análisis de SonarQube incluye también el frontend, pero actualmente no existe una suite de pruebas de React que genere un informe LCOV. Por ello, la cobertura total de SonarQube puede ser menor que la del informe Python.

## Ejecución local

Desde la raíz de MEDYXIA, en PowerShell:

```powershell
backend\.venv\Scripts\python.exe -m pip install -r backend/requirements-dev.txt
backend\.venv\Scripts\python.exe -m coverage run backend/manage.py test portal --verbosity 2
backend\.venv\Scripts\python.exe -m coverage xml
backend\.venv\Scripts\python.exe -m coverage html
backend\.venv\Scripts\python.exe -m coverage report
```

La suite utiliza una base de prueba temporal. `coverage.xml` contiene el informe que importa SonarQube y `htmlcov/index.html` permite revisar las líneas no ejecutadas. Ambos resultados se excluyen de Git, al igual que el archivo `.coverage`.

## Conexión con GitHub Actions

Proyecto de SonarQube: `ImDeluxe2231_MEDYXIA`.
Organización: `imdeluxe2231`.

1. En SonarQube Cloud, entrar al proyecto, abrir **Administration → Analysis Method** y desactivar **Automatic Analysis**. La importación de cobertura requiere el análisis de CI.
2. En **My Account → Security**, generar un token de análisis para la integración. Mantenerlo fuera del código y de los documentos.
3. En el repositorio GitHub, abrir **Settings → Secrets and variables → Actions → New repository secret**. Usar el nombre `SONAR_TOKEN` y guardar allí el token.
4. Subir `.coveragerc`, `backend/requirements-dev.txt`, `sonar-project.properties`, `.github/workflows/sonarqube.yml`, `.gitignore` y este documento.
5. Abrir **Actions → Tests and SonarQube coverage**. El workflow se inicia al subir cambios a `main` y también puede ejecutarse desde **Run workflow**.
6. Tras finalizar, revisar **Coverage** en el panel de SonarQube Cloud. Si falla el análisis, consultar el paso **Send analysis and coverage to SonarQube Cloud**.

El workflow instala las dependencias, ejecuta las pruebas, genera `coverage.xml` y después realiza el escaneo. No envía el informe si la suite de pruebas falla. Las solicitudes de cambios desde repositorios externos ejecutan las pruebas, pero no reciben el token de SonarQube.

## Primera medición local

El 13 de noviembre de 2026 se ejecutaron 38 pruebas satisfactoriamente. coverage.py informó un 80 % global del backend al combinar líneas y ramas. Es una medición local de Python; no constituye la cobertura global de React y Django ni el resultado de SonarQube Cloud. Los comandos de administración sin pruebas también permanecen incluidos en el alcance.
