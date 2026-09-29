import { useEffect, useRef, useState } from "react";
import { Building2, ChartNoAxesCombined, ChevronLeft, ChevronRight, ClipboardList, FileCheck2, FlaskConical, HeartPulse } from "lucide-react";
import admission from "../../public/images/sistema-ocupacional/admision_paciente.png";
import laboratory from "../../public/images/sistema-ocupacional/laboratorio.png";
import history from "../../public/images/sistema-ocupacional/historia_medica.png";
import certificates from "../../public/images/sistema-ocupacional/certificado_medico.png";
import enterprise from "../../public/images/sistema-ocupacional/panel_empresa.png";
import statistics from "../../public/images/sistema-ocupacional/datos_estadisticos.png";
import healthcareDigital from "../../public/images/medyxia-salud-digital.png";

const screens = [
  {
    title: "Admisión de pacientes", eyebrow: "Inicio de la atención", icon: ClipboardList, image: admission,
    description: "Registra y gestiona a los pacientes que ingresan a la evaluación ocupacional. Consulta su ficha, empresa, protocolo y documentos de atención.",
    points: ["Ficha y empresa del paciente", "Protocolo asignado", "Ruta de atención y documentos"],
  },
  {
    title: "Evaluación por especialidades", eyebrow: "Trabajo del equipo médico", icon: FlaskConical, image: laboratory,
    description: "Cada especialidad consulta las atenciones que le corresponden y registra el avance de sus evaluaciones dentro del flujo ocupacional.",
    points: ["Laboratorio y otras áreas", "Estado de atención", "Seguimiento por protocolo"],
  },
  {
    title: "Historia médica organizada", eyebrow: "Documentación clínica", icon: HeartPulse, image: history,
    description: "Consulta la documentación clínica ocupacional de cada paciente, incluidos certificados, resúmenes y EMO, para facilitar su seguimiento.",
    points: ["Documentos por paciente", "Consulta ordenada", "Seguimiento clínico"],
  },
  {
    title: "Certificados ocupacionales", eyebrow: "Dictamen y documentos", icon: FileCheck2, image: certificates,
    description: "Consulta el certificado médico ocupacional y el estado de la evaluación. Las observaciones pendientes se mantienen visibles hasta su levantamiento.",
    points: ["Estado de evaluación", "Certificados médicos", "Observaciones pendientes"],
  },
  {
    title: "Panel para empresas", eyebrow: "Acceso empresarial", icon: Building2, image: enterprise,
    description: "La empresa accede a la información ocupacional de sus colaboradores para consultar certificados, reportes, resultados y seguimiento de atenciones.",
    points: ["Consulta empresarial", "Reportes y certificados", "Seguimiento de colaboradores"],
  },
  {
    title: "Indicadores ocupacionales", eyebrow: "Lectura de resultados", icon: ChartNoAxesCombined, image: statistics,
    description: "Visualiza un resumen gráfico de los resultados ocupacionales: aptos, no aptos y observados, con indicadores para apoyar el análisis.",
    points: ["Distribución de aptitud", "Gráficos de resultados", "Vista consolidada"],
  },
];

export default function PlatformCarousel() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setActive(index => (index + 1) % screens.length), 7500);
    return () => window.clearTimeout(timer);
  }, [active]);

  useEffect(() => {
    const list = tabsRef.current;
    const tab = activeTabRef.current;
    if (!list || !tab) return;
    const left = tab.offsetLeft - list.offsetLeft - (list.clientWidth - tab.clientWidth) / 2;
    list.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  const selected = screens[active];
  const move = (direction: number) => setActive(index => (index + direction + screens.length) % screens.length);

  return (
    <section id="sistema-real" className="platform-showcase px-5 py-20 sm:px-6 sm:py-24" aria-labelledby="platform-title">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="platform-kicker text-xs font-bold uppercase tracking-[0.18em]">Explora la plataforma</span>
            <h2 id="platform-title" className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Así se ve el sistema por dentro</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">Conoce Medyxia en acción: seis módulos conectados que acompañan cada etapa de la atención ocupacional, desde la admisión hasta los indicadores.</p>
          </div>
          <figure className="platform-feature-frame relative isolate w-full max-w-xs shrink-0 self-start rounded-2xl p-[2px] sm:mr-5 sm:w-64 sm:self-center lg:w-72" aria-label="Profesional de salud con tecnología digital">
            <div className="relative overflow-hidden rounded-[14px] bg-[#142035]">
              <img src={healthcareDigital} alt="Profesional de salud usando una tableta con elementos de tecnología médica" loading="lazy" decoding="async" className="platform-feature-photo block aspect-[2.35/1] w-full object-cover object-center" />
              <span aria-hidden="true" className="platform-feature-shine absolute inset-0" />
            </div>
          </figure>
        </div>

        <div ref={tabsRef} role="tablist" aria-label="Pantallas del sistema ocupacional" className="platform-tabs mt-7 flex gap-2 overflow-x-auto pb-3">
          {screens.map(({ title, icon: Icon }, index) => (
            <button key={title} ref={active === index ? activeTabRef : null} type="button" role="tab" id={`platform-tab-${index}`} aria-selected={active === index} aria-controls="platform-panel"
              onClick={() => setActive(index)} onKeyDown={event => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1);
                }
              }}
              className={`platform-tab inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all duration-300 ${active === index ? "platform-tab-active" : ""}`}>
              <Icon size={17} strokeWidth={1.8} />{title}
            </button>
          ))}
        </div>
        <div className="mt-1 flex items-center gap-3" aria-label="Controles del carrusel">
          <button type="button" onClick={() => move(-1)} aria-label="Módulo anterior" className="platform-arrow"><ChevronLeft size={16} /></button>
          <div className="platform-track h-1.5 flex-1 overflow-hidden rounded-full"><div key={active} className="platform-progress h-full rounded-full" /></div>
          <button type="button" onClick={() => move(1)} aria-label="Módulo siguiente" className="platform-arrow"><ChevronRight size={16} /></button>
        </div>

        <div id="platform-panel" role="tabpanel" aria-labelledby={`platform-tab-${active}`} className="platform-panel mt-5 overflow-hidden rounded-[28px] border">
          <div key={selected.title} className="platform-panel-content grid lg:grid-cols-[minmax(0,1.4fr)_minmax(300px,.65fr)]">
            <div className="platform-image-wrap relative min-w-0 p-4 sm:p-5">
              <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
                <div className="flex items-center gap-1.5 border-b border-slate-100 bg-white px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-3 text-[11px] font-semibold text-slate-500">Vista del sistema ocupacional</span>
                </div>
                <img src={selected.image} alt={`Captura de demostración: ${selected.title}`} loading="lazy" decoding="async" className="block w-full" />
              </div>
            </div>
            <div className="platform-copy flex flex-col justify-center p-7 sm:p-9">
              <span className="platform-kicker text-xs font-bold uppercase tracking-[0.16em]">{selected.eyebrow}</span>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl">{selected.title}</h3>
              <p className="mt-5 text-base leading-7 text-slate-300">{selected.description}</p>
              <ul className="mt-7 space-y-3">
                {selected.points.map(point => <li key={point} className="flex items-center gap-3 text-sm font-medium text-slate-200"><span className="platform-check flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-emerald-400">✓</span>{point}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
