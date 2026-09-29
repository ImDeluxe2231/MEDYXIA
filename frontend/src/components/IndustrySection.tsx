import { ArrowRight, BriefcaseBusiness, Factory, HeartPulse, HardHat, Leaf, Truck } from "lucide-react";

const sectors = [
  { name: "Salud", icon: HeartPulse, text: "Operaciones clínicas y seguimiento ocupacional." },
  { name: "Industria", icon: Factory, text: "Procesos, información y equipos conectados." },
  { name: "Minería", icon: HardHat, text: "Herramientas adaptadas a operaciones exigentes." },
  { name: "Agroindustria", icon: Leaf, text: "Digitalización de tareas y datos de campo." },
  { name: "Logística", icon: Truck, text: "Visibilidad y coordinación de procesos." },
  { name: "Otros sectores", icon: BriefcaseBusiness, text: "Proyectos TI según la necesidad de cada organización." },
];

export default function IndustrySection({ onConsult }: { onConsult: (interest: string) => void }) {
  return <section id="industrias" className="bg-[#EEF4FF] px-5 py-20 sm:px-6 sm:py-24">
    <div className="mx-auto max-w-6xl">
      <div className="grid gap-5 lg:grid-cols-[1fr_.8fr] lg:items-end"><div><span className="text-xs font-bold uppercase tracking-[.16em] text-indigo-700">Tecnología para más sectores</span><h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#0A1B3D] sm:text-4xl">Soluciones que se adaptan a la forma de trabajar de cada industria.</h2></div><p className="text-base leading-8 text-slate-600">Nuestro sistema ocupacional es la propuesta principal para el sector salud. También desarrollamos y acompañamos soluciones de tecnología para organizaciones de otros rubros.</p></div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{sectors.map(({ name, icon: Icon, text }, i) => <article key={name} className="group rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-50 to-indigo-100 text-sky-700"><Icon size={23} /></span><span className="mt-5 block text-xs font-bold tracking-widest text-indigo-400">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-1 text-lg font-extrabold text-[#0A1B3D]">{name}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{text}</p><button onClick={() => onConsult(`Servicios TI para ${name}`)} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-sky-700 hover:text-sky-900">Consultar solución <ArrowRight size={16} /></button></article>)}</div>
    </div>
  </section>;
}
