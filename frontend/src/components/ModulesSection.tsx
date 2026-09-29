import dashboardImage from "../../public/images/plataforma/dashboard_operativo.png";
import admissionsImage from "../../public/images/plataforma/admision_agendamiento.png";
import evaluationImage from "../../public/images/plataforma/evaluacion_medica.png";
import certificatesImage from "../../public/images/plataforma/certificados_digitales.png";
import companiesImage from "../../public/images/plataforma/gestion_empresas.png";
import reportsImage from "../../public/images/plataforma/reporte_analitica.png";
import healthcareTabletImage from "../../public/images/healthcare-tablet.jpg";
import { ArrowRight, LayoutDashboard, UserPlus, Stethoscope, Shield, Building2, Database, CircleCheck } from "lucide-react";

const accents = [
  { color: '#0284c7', bright: '#38bdf8', rgb: '14, 165, 233', end: '#2563eb' },
  { color: '#7c3aed', bright: '#c4b5fd', rgb: '139, 92, 246', end: '#6366f1' },
  { color: '#0f766e', bright: '#5eead4', rgb: '20, 184, 166', end: '#059669' },
  { color: '#b45309', bright: '#fcd34d', rgb: '245, 158, 11', end: '#ea580c' },
  { color: '#be185d', bright: '#f9a8d4', rgb: '236, 72, 153', end: '#e11d48' },
  { color: '#4338ca', bright: '#a5b4fc', rgb: '99, 102, 241', end: '#9333ea' },
];

const modules = [
  { icon: LayoutDashboard, image: dashboardImage, title: "Dashboard operativo", description: "Consulta los indicadores y el avance de las evaluaciones desde una vista central.", detail: "Indicadores · Seguimiento diario" },
  { icon: UserPlus, image: admissionsImage, title: "Admisión y agendamiento", description: "Organiza el registro de pacientes, las citas y el ingreso a la atención médica.", detail: "Pacientes · Citas · Admisión" },
  { icon: Stethoscope, image: evaluationImage, title: "Evaluación médica", description: "Reúne la historia clínica, los exámenes y el dictamen de aptitud en un mismo flujo.", detail: "Historia clínica · Exámenes" },
  { icon: Shield, image: certificatesImage, title: "Certificados digitales", description: "Conoce el proceso de emisión y gestión de certificados para tu institución.", detail: "Emisión · Gestión documental" },
  { icon: Building2, image: companiesImage, title: "Gestión de empresas", description: "Ordena las empresas afiliadas y sus protocolos de evaluación ocupacional.", detail: "Empresas · Protocolos" },
  { icon: Database, image: reportsImage, title: "Reportes y analítica", description: "Explora reportes y consolidados que ayudan a dar seguimiento a la operación.", detail: "Reportes · Consolidación de datos" },
];

export default function ModulesSection({ onDemo }: { onDemo: (interest: string) => void }) {
  return (
    <section id="módulos" className="py-20 sm:py-24 px-5 sm:px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="modules-feature mb-10 grid items-center gap-8 overflow-hidden rounded-3xl p-6 sm:mb-12 sm:p-9 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:px-12">
          <div className="modules-feature-copy">
            <span className="modules-feature-eyebrow mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em]"><span className="h-px w-5 bg-current" /> Plataforma médica</span>
            <h2 className="modules-feature-title mb-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Cada etapa de tu clínica.<br /><span>Un mismo lugar.</span></h2>
            <p className="modules-feature-description max-w-lg text-base leading-relaxed">Descubre cómo se conectan los módulos de Medyxia con el trabajo diario de tu equipo, desde la admisión hasta los reportes.</p>
            <button onClick={() => onDemo("Plataforma médica completa")} className="modules-feature-button mt-7 inline-flex items-center justify-center gap-3 rounded-xl px-5 py-3.5 text-sm font-bold transition-transform duration-300 hover:-translate-y-0.5">Conocer la plataforma <ArrowRight size={17} /></button>
          </div>
          <div className="modules-feature-visual relative min-h-[245px] overflow-hidden rounded-[22px] sm:min-h-[285px]">
            <img src={healthcareTabletImage} alt="Profesional de salud utilizando una tableta" loading="lazy" decoding="async" className="modules-feature-photo absolute inset-0 h-full w-full object-cover" />
            <div className="modules-feature-caption absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-xl p-3 sm:inset-x-5 sm:bottom-5">
              <span className="modules-feature-caption-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"><CircleCheck size={19} /></span>
              <span><strong className="block text-sm font-bold">Tecnología al servicio de la salud</strong><small className="block text-xs">Conoce el flujo en una demo personalizada</small></span>
            </div>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {modules.map(({ icon: Icon, image, title, description, detail }, index) => (
            <article key={title} className="module-card module-card-visual group relative isolate flex min-h-[350px] flex-col overflow-hidden rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5" style={{ '--card-delay': `${index * 80}ms`, '--module-color': accents[index].color, '--module-bright': accents[index].bright, '--module-rgb': accents[index].rgb, '--module-end': accents[index].end } as React.CSSProperties}>
              <img src={image} alt="" aria-hidden="true" loading="lazy" decoding="async" className="module-art absolute inset-0 z-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.045]" />
              <div className="module-image-wash absolute inset-0 z-[1]" />
              <div className="relative z-10 flex h-full flex-1 flex-col">
                <div className="mb-5 flex items-start justify-between"><span className="module-icon flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"><Icon size={28} strokeWidth={1.8} /></span><span className="module-number text-sm font-bold tabular-nums">0{index + 1}</span></div>
                <h3 className="mb-2 max-w-[85%] text-lg font-bold leading-tight text-slate-900">{title}</h3>
                <p className="module-description max-w-[82%] text-sm leading-6 text-slate-600">{description}</p>
                <div className="module-tags mt-auto flex max-w-[90%] flex-wrap gap-2 pt-5">{detail.split(" · ").map(label => <span key={label} className="rounded-lg px-2.5 py-1 text-xs font-medium">{label}</span>)}</div>
                <button onClick={() => onDemo(title)} aria-label={`Solicitar demo de ${title}`} className="module-action mt-5 flex w-[76%] items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-all duration-300">Solicitar demo <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" /></button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
