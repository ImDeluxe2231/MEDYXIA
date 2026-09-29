import { ArrowRight, CloudCog, Code2, Headset, Network, ShieldCheck, Workflow } from "lucide-react";

const services = [
  { title: "Software a medida", text: "Aplicaciones y sistemas que se ajustan al flujo real de tu organización.", icon: Code2, color: "sky", items: "Web · Integraciones · Procesos" },
  { title: "Redes e infraestructura", text: "Conectividad y equipamiento para mantener a tu equipo trabajando.", icon: Network, color: "violet", items: "Redes · Equipos · Configuración" },
  { title: "Nube y seguridad", text: "Opciones para alojar, proteger y respaldar la información de tu empresa.", icon: CloudCog, color: "emerald", items: "Nube · Accesos · Respaldo" },
  { title: "Automatización y soporte", text: "Mejora tareas repetitivas y recibe apoyo técnico cuando lo necesites.", icon: Workflow, color: "amber", items: "Automatización · Soporte · Consultoría" },
];

export default function TechServicesSection({ onConsult }: { onConsult: (interest: string) => void }) {
  return (
    <section id="servicios" className="tech-section relative overflow-hidden bg-white px-5 py-20 sm:px-6 sm:py-28">
      <div className="max-w-6xl mx-auto">
        <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-violet-700"><span className="h-px w-6 bg-violet-500" /> También hacemos tecnología</span>
            <h2 className="mt-5 text-3xl sm:text-4xl font-extrabold leading-tight text-slate-900">Soluciones TI para empresas <span className="text-sky-600">de cualquier industria.</span></h2>
          </div>
          <p className="max-w-lg text-base leading-8 text-slate-600">Además del sistema de salud ocupacional, desarrollamos y acompañamos proyectos tecnológicos según las necesidades de cada organización.</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, text, icon: Icon, color, items }) => (
            <article key={title} className={"tech-card tech-" + color + " group flex flex-col rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"}>
              <div className="tech-icon flex h-14 w-14 items-center justify-center rounded-2xl"><Icon size={27} strokeWidth={1.7} /></div>
              <h3 className="mt-7 text-lg font-bold leading-snug text-slate-900">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{text}</p>
              <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">{items}</p>
              <button onClick={() => onConsult("Servicio TI · " + title)} className="mt-5 flex items-center gap-2 text-sm font-bold text-sky-700 transition-colors hover:text-sky-900">Consultar proyecto <ArrowRight size={16} /></button>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-5 rounded-[24px] bg-[#0A1B3D] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300"><ShieldCheck size={15} /> Un equipo para tu proyecto</span>
            <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white">Cuéntanos qué necesita tu empresa.</h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">Podemos conversar sobre el alcance y proponerte el siguiente paso.</p>
          </div>
          <button onClick={() => onConsult("Consulta sobre servicios de tecnología")} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3.5 text-sm font-bold text-white hover:bg-sky-400">Hablar de mi proyecto <Headset size={17} /></button>
        </div>
      </div>
    </section>
  );
}
