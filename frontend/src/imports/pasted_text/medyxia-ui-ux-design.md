Actúa como un Diseñador UI/UX Senior y Desarrollador Frontend experto en sistemas de salud (HealthTech). 

Quiero que diseñes y desarrolles la interfaz completa y moderna para "Medyxia", un software integral en la nube (SaaS B2B) especializado en la gestión y digitalización de Clínicas de Medicina Ocupacional y Salud en el Trabajo.

A continuación, tienes las especificaciones del sistema de diseño y las 5 pantallas clave que debes construir:

==================================================
1. SISTEMA DE DISEÑO & GUÍA DE ESTILOS (DESIGN SYSTEM)
==================================================
- Paleta de Colores:
  * Primario / Marca: Azul Médico Profundo (#0284C7 / #0369A1) y Slate Oscuro (#0F172A) para barras laterales y navegación.
  * Fondos: Slate Claro (#F8FAFC) para el área de contenido y Blanco (#FFFFFF) para tarjetas/superficies.
  * Estados de Aptitud Laboral Ocupacional:
    - APTO: Verde Esmeralda (#10B981, fondo #D1FAE5).
    - APTO CON RESTRICCIONES / OBSERVADO: Ámbar (#F59E0B, fondo #FEF3C7).
    - NO APTO: Rojo Carmesí (#EF4444, fondo #FEE2E2).
- Tipografía & Espaciado: Fuente Inter / Sans-serif moderna, jerarquía visual estricta y espaciado consistente basado en grid de 8px con Tailwind CSS.
- Navegación Global: Barra lateral izquierda fija (Sidebar) con logotipo "Medyxia Tecnología en Salud", menú de navegación con iconos activos, selector de sede y perfil del usuario en la parte inferior.

==================================================
2. PANTALLAS REQUERIDAS (MULTI-VIEW / MULTI-PAGE)
==================================================

PANTALLA 1: DASHBOARD PRINCIPAL DE LA CLÍNICA (Centro de Control Diario)
- Cabecera: Buscador global, selector de sede ("Sede Principal"), selector de fecha ("Hoy"), campana de notificaciones con badge y avatar del Dr. Rolando P. (Director Médico).
- Fila de 4 KPI Cards superiores:
  1. "Total Evaluaciones Hoy" (124 pacientes, indicador de +12%).
  2. "Aptos" (98 trabajadores - tag verde).
  3. "Observados / Restricciones" (18 trabajadores - tag ámbar).
  4. "No Aptos" (8 trabajadores - tag rojo).
- Sección Central Analítica:
  * Gráfico de barras interactivo: Evaluaciones según tipo de examen (Ingreso, Periódico, Retiro, Reincorporación).
  * Gráfico Donut: Porcentaje de distribución de aptitud médica ocupacional.
- Tabla Principal ("Pacientes y Evaluaciones del Día"):
  * Barra de filtros: Búsqueda por DNI/Nombre, selector desplegable de Empresa Afiliada, filtro de estado y botón "+ Nueva Admisión".
  * Columnas: Hora, DNI, Paciente/Trabajador, Empresa Cliente, Protocolo/Tipo de Examen, Checklist de Exámenes Auxiliares (Tags: Triaje ✓, Lab ✓, Audio ✓, Rayos X ⏳), Dictamen (Badge Apto/Observado) y Botón "Ver Ficha".

PANTALLA 2: ADMISIÓN, AGENDAMIENTO & CITAS
- Formulario de Registro Ágil: Datos del colaborador (DNI con autocompletado, Nombres, Edad, Sexo, Cargo/Puesto), Empresa Afiliada y asignación de Protocolo de Exámenes Ocupacionales según matriz de riesgo.
- Calendario / Agenda de Citas: Vista de turnos programados por empresa y horario de atención.
- Cola de Atención en Triaje: Lista en tiempo real de pacientes en sala de espera, clasificados por estación (Triaje, Laboratorio, Audiometría, Médico Ocupacional).

PANTALLA 3: FICHA DE EVALUACIÓN MÉDICA OCUPACIONAL & CERTIFICADO
- Banner Superior del Trabajador: Avatar, Nombre completo, DNI, Edad, Puesto ("Operador de Maquinaria"), Empresa ("Minera del Sur S.A."), Tipo de Examen ("Periódico Anual").
- Área de Examen Clínico (Diseño a 2 columnas):
  * Columna Izquierda (70%): Pestañas horizontales (1. Anamnesis y Antecedentes, 2. Exámenes Auxiliares con checklist de resultados: Laboratorio, Audiometría, Espirometría, Rayos X con opción de previsualizar PDF adjunto, 3. Conclusiones y Recomendaciones Médicas).
  * Columna Derecha (30% - Panel de Dictamen y Firma):
    - Selector de Aptitud: Botones radio grandes para "Apto", "Apto con Restricciones" y "No Apto".
    - Checklist de restricciones laborales (ej. "Protección auditiva obligatoria", "Evitar trabajo en altura > 1.80m").
    - Cuadro de Firma Digital Médica con sello y colegiatura (CMP).
    - Botón primario destacado: "Firmar Digitalmente y Emitir Certificado Médico".

PANTALLA 4: GESTIÓN DE EMPRESAS AFILIADAS, PROTOCOLOS & REPORTES
- Directorio de Empresas Clientes: Tarjetas y tabla de empresas registradas (RUC, Razón Social, Sector económico, Número de trabajadores evaluados, Protocolos activos).
- Configurador de Protocolos: Módulo para definir qué exámenes auxiliares son obligatorios según el perfil de riesgo del puesto de trabajo.
- Portal de Entrega en Tiempo Real: Panel donde las empresas clientes pueden descargar consolidados epidemiológicos y certificados de sus colaboradores al instante.

PANTALLA 5: LANDING PAGE COMERCIAL (SaaS B2B)
- Header: Logotipo de Medyxia, menú de navegación (Características, Módulos, Impacto, Testimonios) y botón "Solicita Demo".
- Hero Section: Título "El Software Integral para Clínicas de Medicina Ocupacional", subtítulo sobre digitalización de historias clínicas y reportes en tiempo real, formulario de captura rápida de correo con botón CTA y maqueta visual del Dashboard.
- Problemática vs Solución: Cuadrícula comparativa (Fin al papel y desorden en Excel vs Historias clínicas digitales, firma electrónica y sincronización instantánea).
- Métricas de Impacto & Prueba Social: Contadores (+10,000 informes emitidos, +300 horas ahorradas al mes) y tarjeta de testimonio del Policlínico San Vicente Cañete.
- Footer: Enlaces legales, soporte 24/7 y contacto.

==================================================
3. REQUERIMIENTOS TÉCNICOS & DE ENTREGA
==================================================
- Genera código modular, limpio y completamente interactivo usando React con Tailwind CSS y componentes accesibles (o la estructura de vistas que permita cambiar de pantalla fácilmente).
- Asegúrate de que las tablas, modales, gráficos y formularios tengan datos simulados realistas de medicina ocupacional.