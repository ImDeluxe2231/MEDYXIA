import { useEffect, useState } from "react";
import { Activity, ArrowRight, BookOpen, BriefcaseBusiness, Building2, ChevronDown, HeartPulse, Menu, Moon, Phone, Sun, X } from "lucide-react";
import ModulesSection from "../components/ModulesSection";
import TechServicesSection from "../components/TechServicesSection";
import DemoModal from "../components/DemoModal";
import ComplaintModal from "../components/ComplaintModal";
import ContentModal from "../components/ContentModal";
import systemPreview from "../../public/images/sistema-ocupacional/datos_estadisticos.png";
import logo from "../imports/image-1.png";

const nav = [
  { label: "Sistema ocupacional", href: "#módulos" },
  { label: "Cómo funciona", href: "#proceso" },
  { label: "Servicios TI", href: "#servicios" },
  { label: "Preguntas", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

const audiences = [
  { title: "Centros de salud", text: "Organiza pacientes, protocolos, evaluaciones y documentos desde un recorrido de atención.", icon: Building2 },
  { title: "Equipo médico", text: "Consulta las atenciones de cada especialidad y da seguimiento a los resultados ocupacionales.", icon: HeartPulse },
  { title: "Empresas", text: "Accede a información y reportes ocupacionales de los colaboradores según los permisos configurados.", icon: BriefcaseBusiness },
];

const questions = [
  { q: "¿Qué puedo ver en una demostración?", a: "Puedes conocer admisión, evaluaciones por especialidad, historia médica, certificados, panel de empresa e indicadores. Cuéntanos qué partes necesita revisar tu equipo." },
  { q: "¿Cómo se organiza la atención de un paciente?", a: "La ficha de admisión reúne los datos de registro, la empresa y el protocolo. La ruta de atención ayuda a seguir las evaluaciones previstas." },
  { q: "¿Pueden las empresas consultar resultados?", a: "El sistema incluye un panel de empresa para consultar información ocupacional y dar seguimiento según los accesos que se configuren." },
  { q: "¿Medyxia trabaja con empresas de otros sectores?", a: "Sí. Además del sistema de salud ocupacional, recibe consultas sobre desarrollo de software, redes, nube, automatización y soporte para distintas industrias." },
  { q: "¿Cómo se define el precio o el alcance?", a: "El equipo evalúa los módulos, usuarios, sedes y necesidades de cada organización antes de preparar una propuesta. Solicita una conversación para revisar tu caso." },
];

export default function LandingV2() {
  const [interest, setInterest] = useState<string | null>(null);
  const [showComplaint, setShowComplaint] = useState(false);
  const [contentSlug, setContentSlug] = useState<string | null>(null);
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const go = (href: string) => {
    setMenuOpen(false);
    const root = document.getElementById("landing-root");
    const target = document.getElementById(href.slice(1));
    if (root && target) {
      const rootRect = root.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      root.scrollTo({ top: root.scrollTop + targetRect.top - rootRect.top - 78, behavior: "smooth" });
    }
  };

  return <>
    {interest !== null && <DemoModal interest={interest} onClose={() => setInterest(null)} />}
    {showComplaint && <ComplaintModal onClose={() => setShowComplaint(false)} />}
    {contentSlug && <ContentModal slug={contentSlug} onClose={() => setContentSlug(null)} />}
    <div id="landing-root" className={"h-dvh overflow-y-auto overflow-x-clip " + (dark ? "landing-dark" : "bg-white")}>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
          <button type="button" onClick={() => go("#hero")} className="flex shrink-0 items-center gap-3 text-left" aria-label="Volver al inicio de Medyxia">
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white"><img src={logo} alt="" className="h-full w-full object-contain" /></span>
            <span><strong className="block text-sm font-extrabold leading-tight text-slate-900">Medyxia</strong><small className="hidden text-[11px] text-slate-500 sm:block">Tecnología en Salud E.I.R.L.</small></span>
          </button>
          <nav className="hidden items-center gap-5 xl:flex" aria-label="Navegación principal">{nav.map(item => <button type="button" key={item.href} onClick={() => go(item.href)} className="text-sm font-semibold text-slate-600 transition-colors hover:text-sky-700">{item.label}</button>)}</nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setDark(value => !value)} aria-label={dark ? "Activar modo claro" : "Activar modo oscuro"} className="hidden rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50 sm:flex">{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
            <button onClick={() => setInterest("Sistema de Salud Ocupacional")} className="rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-sky-700 sm:text-sm">Solicitar demo</button>
            <button onClick={() => setMenuOpen(value => !value)} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} className="rounded-xl border border-slate-200 p-2.5 text-slate-700 xl:hidden">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
      </header>
      {menuOpen && <div className="fixed inset-0 z-40 bg-slate-950/40 pt-[72px] xl:hidden" onClick={() => setMenuOpen(false)}>
        <nav aria-label="Navegación móvil" onClick={event => event.stopPropagation()} className="mx-3 mt-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl">
          {nav.map(item => <button type="button" key={item.href} onClick={() => go(item.href)} className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-sky-50">{item.label}<ArrowRight size={15} /></button>)}
          <button onClick={() => setDark(value => !value)} className="mt-2 flex w-full items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600">{dark ? <Sun size={16} /> : <Moon size={16} />}{dark ? "Modo claro" : "Modo oscuro"}</button>
        </nav>
      </div>}

      <main>
        <section id="hero" className="hero-occupational relative overflow-hidden bg-gradient-to-br from-[#F0F9FF] via-white to-[#EEF6FC] px-5 pb-16 pt-32 sm:px-6 md:pb-24 md:pt-40">
          <div className="pointer-events-none absolute -right-24 top-4 h-96 w-96 rounded-full bg-sky-200/35 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[.86fr_1.14fr]">
            <div className="animate-[medyxia-enter_800ms_ease-out_both]">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-4 py-2 text-xs font-bold text-sky-700 shadow-sm"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Sistema de Salud Ocupacional</span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl xl:text-[3.55rem]">De la admisión al resultado, <span className="text-sky-600">todo en un mismo flujo.</span></h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">Medyxia ayuda a organizar las evaluaciones médicas ocupacionales, la documentación clínica y el seguimiento que necesitan los centros de salud y las empresas.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => setInterest("Sistema de Salud Ocupacional")} className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-sky-600/20 transition-all hover:-translate-y-0.5 hover:bg-sky-700">Solicitar una demo <ArrowRight size={17} /></button>
                <button onClick={() => go("#módulos")} className="hero-secondary-cta inline-flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white px-6 py-4 text-sm font-bold text-sky-800 hover:bg-sky-50">Explorar el sistema <ChevronDown size={17} /></button>
              </div>
              <div className="mt-9 flex flex-wrap gap-2" aria-label="Áreas del sistema">{["Admisión", "Evaluación médica", "Certificados", "Panel de empresa"].map(label => <span key={label} className="hero-feature-pill rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-600">{label}</span>)}</div>
            </div>
            <figure className="hero-system-figure relative min-w-0 animate-[medyxia-enter_1000ms_ease-out_both]">
              <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-sky-300/40 via-blue-100/50 to-emerald-100/40 blur-xl" />
              <div className="relative overflow-hidden rounded-[26px] border border-slate-200 bg-white p-2.5 shadow-2xl shadow-slate-900/15 sm:p-3">
                <div className="flex items-center gap-1.5 px-3 pb-2"><span className="h-2 w-2 rounded-full bg-rose-400" /><span className="h-2 w-2 rounded-full bg-amber-400" /><span className="h-2 w-2 rounded-full bg-emerald-400" /><span className="ml-3 text-[10px] font-semibold text-slate-400">Vista del sistema · indicadores ocupacionales</span></div>
                <img src={systemPreview} alt="Captura del sistema de salud ocupacional con indicadores de aptitud y gráficos" className="block w-full rounded-xl" width="1824" height="856" fetchPriority="high" />
              </div>
              <figcaption className="relative mt-3 text-center text-xs text-slate-500">Captura del sistema en un entorno de demostración · datos ficticios</figcaption>
            </figure>
          </div>
        </section>

        <ModulesSection onDemo={setInterest} />

        <section id="para-quienes" className="px-5 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-6xl"><div className="max-w-2xl"><span className="text-xs font-bold uppercase tracking-[.16em] text-sky-700">Diseñado para trabajar juntos</span><h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">Una vista útil para cada equipo.</h2><p className="mt-4 text-base leading-7 text-slate-600">El proceso conecta a quienes registran, evalúan y consultan la información ocupacional.</p></div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">{audiences.map(({ title, text, icon: Icon }) => <article key={title} className="audience-card rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-600"><Icon size={23} /></span><h3 className="mt-6 text-xl font-bold text-slate-900">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{text}</p></article>)}</div>
          </div>
        </section>

        <TechServicesSection onConsult={setInterest} />

        <section id="faq" className="bg-[#F2F8FC] px-5 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.75fr_1.25fr]">
            <div><span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-sky-700"><Activity size={16} /> Preguntas frecuentes</span><h2 className="mt-5 text-3xl font-extrabold text-slate-900 sm:text-4xl">Lo esencial antes de conocer el sistema.</h2><p className="mt-4 text-base leading-7 text-slate-600">Si tu proceso tiene necesidades particulares, podemos revisarlas en una demostración.</p><button onClick={() => setInterest("Consulta sobre el sistema ocupacional")} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-sky-700 hover:text-sky-900">Hacer una consulta <ArrowRight size={16} /></button></div>
            <div className="space-y-3">{questions.map(({ q, a }) => <details key={q} className="faq-item group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-900">{q}<ChevronDown size={18} className="shrink-0 text-sky-600 transition-transform group-open:rotate-180" /></summary><p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">{a}</p></details>)}</div>
          </div>
        </section>

        <section id="contacto" className="relative overflow-hidden bg-[#07172F] px-5 py-20 sm:px-6 sm:py-24">
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div><span className="text-xs font-bold uppercase tracking-[.16em] text-emerald-300">Conversemos sobre tu operación</span><h2 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">Mira cómo el sistema puede acompañar tu proceso ocupacional.</h2><p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">Cuéntanos qué módulos necesitas y te mostraremos un recorrido enfocado en tu equipo.</p></div>
            <button onClick={() => setInterest("Demostración del Sistema de Salud Ocupacional")} className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 py-4 text-sm font-bold text-white shadow-xl hover:bg-sky-400">Solicitar demostración <ArrowRight size={17} /></button>
          </div>
        </section>
      </main>

      <footer className="bg-[#060E21] px-5 py-12 text-slate-400 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white"><img src={logo} alt="" className="h-full w-full object-contain" /></span><div><strong className="block text-base text-white">Medyxia</strong><span className="text-xs">Tecnología en Salud E.I.R.L.</span></div></div><p className="mt-5 max-w-sm text-sm leading-7">Sistema de salud ocupacional y servicios de tecnología para organizaciones de distintos sectores.</p><a href="https://wa.me/51933231597" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 hover:text-white"><Phone size={16} /> Conversar por WhatsApp</a></div>
          <div><h3 className="text-sm font-bold text-white">Explorar</h3><div className="mt-4 flex flex-col items-start gap-3">{nav.slice(0, 4).map(item => <button key={item.href} onClick={() => go(item.href)} className="text-sm hover:text-white">{item.label}</button>)}</div></div>
          <div><h3 className="text-sm font-bold text-white">Ayuda y contacto</h3><div className="mt-4 flex flex-col items-start gap-3"><button onClick={() => setInterest("Consulta general sobre Medyxia")} className="text-sm hover:text-white">Enviar una consulta</button><button onClick={() => setShowComplaint(true)} className="inline-flex items-center gap-2 text-sm hover:text-white"><BookOpen size={15} /> Libro de Reclamaciones</button><button onClick={() => setContentSlug("privacidad")} className="text-sm hover:text-white">Privacidad</button><button onClick={() => setContentSlug("terminos")} className="text-sm hover:text-white">Términos</button></div></div>
        </div>
        <div className="mx-auto mt-12 flex max-w-6xl flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row"><span>© 2026 Medyxia Tecnología en Salud E.I.R.L.</span><span>Capturas del sistema con datos ficticios de demostración.</span></div>
      </footer>
    </div>
  </>;
}

