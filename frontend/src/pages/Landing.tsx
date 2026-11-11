import occupationalDashboard from "../../public/images/sistema-ocupacional/datos_estadisticos.png";
import missionMedicalTeam from "../../public/images/mission-medical-team.png";
import visionLatamHealth from "../../public/images/vision-latam-health.png";
import resultsMedicalAnalytics from "../../public/images/results-medical-analytics.png";
import technologyCloudDoctor from "../../public/images/technology-cloud-doctor.png";
import centralizedPlatformCutout from "../../public/images/centralized-platform-cutout.png";
import organizationsPlatformCutout from "../../public/images/organizations-platform-cutout.png";
import valueInnovation from "../../public/images/valores/innovacion.png";
import valueSecurity from "../../public/images/valores/seguridad.png";
import valueCommitment from "../../public/images/valores/compromiso.png";
import valueQuality from "../../public/images/valores/calidad.png";
import valueTrust from "../../public/images/valores/confianza.png";
import valueCustomer from "../../public/images/valores/orientacion_cliente.png";
import valueTeamwork from "../../public/images/valores/trabajo_equipo.png";
import valueTransformation from "../../public/images/valores/transformacion_digital.png";
import mascotFull from "../../public/images/medyxia-mascot-full.png";
import mascotExpressions from "../../public/images/medyxia-mascot-expressions.png";
import PlatformCarousel from "../components/PlatformCarousel";
import ModulesSection from "../components/ModulesSection";
import ComplaintModal from "../components/ComplaintModal";
import ContentModal from "../components/ContentModal";
import { submitForm, ApiError, type SavedSubmission } from "../lib/api";
import { useDialog } from "../components/useDialog";
import { useState, useEffect, useCallback, useRef } from "react";
import {
  Heart, Zap, ArrowRight, CheckCircle, X, Check,
  LayoutDashboard, UserPlus, Stethoscope, Shield,
  Building2, Database, FileText, Clock, Star,
  Phone, ChevronLeft, ChevronRight, Mail, MapPin,
  Activity, Users, Award, ChevronDown,
  Code2, Wrench, Server, Cloud, Briefcase, GraduationCap,
  Wifi, Globe, Lock,
  MessageCircle, Send, Sparkles,
  BookOpen, AlertCircle,
  Moon, Sun, Menu, ChevronUp,
} from "lucide-react";
import imgLogo from "../imports/image-1.png";
import imgColabSanVicente from "../imports/image-6.png";
import imgColabNeovitalis from "../imports/image-7.png";
import GlyphsPolyLaptopCode from "../imports/GlyphsPolyLaptopCode";
import SelfhstItTools from "../imports/SelfhstItTools";
import StreamlineFlexCellularNetworkLteRemix from "../imports/StreamlineFlexCellularNetworkLteRemix";
import CarbonIbmCloudSecurityComplianceCenter from "../imports/CarbonIbmCloudSecurityComplianceCenter";
import FlowbiteUserHeadsetSolid from "../imports/FlowbiteUserHeadsetSolid";
import StreamlineFreehandColorJobSearchMagnifierBriefcase from "../imports/StreamlineFreehandColorJobSearchMagnifierBriefcase";
import imgColabLosUrbanos from "../imports/image-8.png";
import imgColabCanales from "../imports/Captura_de_pantalla_2026-09-04_180507.png";

/* ─── Static data ─────────────────────────────────────────── */

const mainSlides = [
  {
    id: 0,
    bg: "from-[#071E59] via-[#0B2D6E] to-[#0C497E]",
    accent: "#18E693",
    ctaText: "#0A1B3D",
    tag: "Plataforma digital",
    title: "Centraliza la información\nde tu organización",
    subtitle: "Gestiona tus procesos de forma más ordenada y eficiente desde una sola consola en la nube.",
    cta: "Conocer más",
    visual: "dashboard",
  },
  {
    id: 1,
    bg: "from-[#07598F] via-[#0878B9] to-[#064779]",
    accent: "#A0FF69",
    ctaText: "#0A1B3D",
    tag: "Tecnología",
    title: "Tecnología de\núltima generación",
    subtitle: "Una plataforma preparada para integrar seguridad, copias de respaldo y acceso desde distintas sedes.",
    cta: "Ver plataforma",
    visual: "features",
  },
  {
    id: 2,
    bg: "from-[#4362EB] to-[#2F4AC5]",
    accent: "#7BFFC9",
    ctaText: "#0A1B3D",
    tag: "Quiénes somos",
    title: "Nuestra\nMisión",
    subtitle: "Brindar soluciones tecnológicas integrales, innovadoras y seguras adaptadas a las necesidades de cada organización.",
    cta: "Conocer más",
    visual: "mision",
  },
  {
    id: 3,
    bg: "from-[#0F172A] to-[#1E1B4B]",
    accent: "#A0FF69",
    ctaText: "#0A1B3D",
    tag: "Quiénes somos",
    title: "Nuestra\nVisión",
    subtitle: "Ser referentes en tecnología en el Perú y Latinoamérica, impulsando la transformación digital de las organizaciones.",
    cta: "Conocer más",
    visual: "vision",
  },
  {
    id: 4,
    bg: "from-[#0F172A] to-[#1E1B4B]",
    accent: "#18E693",
    ctaText: "#001368",
    tag: "Resultados",
    title: "Impacto real en\ntu clínica",
    subtitle: "Más de 10,000 certificados emitidos, +300 horas ahorradas al mes y 98% de satisfacción.",
    cta: "Acceder a la plataforma",
    visual: "metrics",
  },
  {
    id: 5,
    bg: "from-[#175C95] to-[#0D3D65]",
    accent: "#A0FF69",
    ctaText: "#0A1B3D",
    tag: "Nuestros clientes",
    title: "Organizaciones que\nconfían en Medyxia",
    subtitle: "Descubre cómo nuestras soluciones se adaptan a las necesidades de cada organización.",
    cta: "Conocer más",
    visual: "clients",
  },
];

const faqCategories = [
  {
    label: "Plataforma",
    color: "bg-violet-100 text-violet-700",
    activeColor: "bg-violet-600",
    items: [
      {
        q: "¿Cuánto tiempo toma la implementación del software?",
        a: "La configuración inicial y carga de profesiogramas suele tomar entre 5 a 10 días hábiles. Nuestro equipo técnico los asiste en todo el proceso de importación de historias clínicas previas de forma segura, sin interrumpir la operación de la clínica.",
      },
      {
        q: "¿Cumple Medyxia con los requerimientos del DS 005-2012-TR del MINTRA?",
        a: "Sí. Medyxia está completamente adaptado y parametrizado de acuerdo a los estándares del Ministerio de Trabajo del Perú, permitiéndote generar autoevaluaciones, planes de mejora e indicadores ISAT requeridos por ley.",
      },
      {
        q: "¿Puedo acceder al sistema desde cualquier dispositivo?",
        a: "Sí. Medyxia es 100% en la nube, accesible desde cualquier navegador moderno en computadoras, tablets y smartphones. No requiere instalación de software adicional.",
      },
      {
        q: "¿Ofrecen planes para médicos independientes y grandes redes de clínicas?",
        a: "Contamos con licencias flexibles para profesionales independientes, clínicas medianas y grandes corporativos con múltiples sedes. Cada plan se adapta al volumen de evaluaciones y usuarios necesarios.",
      },
    ],
  },
  {
    label: "Seguridad",
    color: "bg-sky-100 text-sky-700",
    activeColor: "bg-sky-600",
    items: [
      {
        q: "¿Los datos de las historias clínicas están seguros?",
        a: "La protección de las historias clínicas es una prioridad. Antes de contratar, nuestro equipo puede mostrarte los controles de acceso, cifrado y tratamiento de datos aplicables a la implementación de tu centro.",
      },
      {
        q: "¿Dónde se almacenan los datos de mis pacientes?",
        a: "La ubicación de los datos, las copias de respaldo y la continuidad del servicio se detallan en la propuesta y el contrato de implementación de cada centro.",
      },
      {
        q: "¿Qué pasa si hay un corte de internet en mi clínica?",
        a: "La plataforma necesita conexión para acceder a los datos en la nube. Recomendamos contar con una conexión alternativa y acordar un procedimiento de contingencia para tu clínica.",
      },
      {
        q: "¿Qué hago si sospecho de un acceso no autorizado?",
        a: "Comunícate de inmediato con nuestro equipo de soporte para que podamos revisar el caso. Cambia la contraseña de la cuenta afectada y evita compartir datos de pacientes por canales no seguros. Te orientaremos sobre los siguientes pasos para proteger la información.",
      },
    ],
  },
  {
    label: "Soporte",
    color: "bg-emerald-100 text-emerald-700",
    activeColor: "bg-emerald-600",
    items: [
      {
        q: "¿Qué tipo de soporte técnico ofrecen?",
        a: "Brindamos soporte técnico 24/7 por WhatsApp, correo electrónico y llamada telefónica. También ofrecemos soporte remoto por videoconferencia y visitas presenciales programadas para clientes en Lima y Cañete.",
      },
      {
        q: "¿Ofrecen capacitación al personal de la clínica?",
        a: "Sí. Incluimos sesiones de capacitación virtual para todo el equipo médico y administrativo como parte del proceso de implementación. Además contamos con videotutoriales y documentación en línea siempre disponible.",
      },
      {
        q: "¿Cuánto cuesta el software de medicina ocupacional?",
        a: "El Plan Básico cuesta S/ 500.00 mensuales + IGV (18%) y el Plan Profesional S/ 650.00 mensuales + IGV (18%). La implementación es un pago único de S/ 350.00 + IGV (18%). Solicita una demo para elegir el plan adecuado para tu organización.",
      },
      {
        q: "¿Qué información debo enviar al reportar una incidencia?",
        a: "Indícanos qué módulo presenta el problema, qué ocurrió y cuándo sucedió. Si puedes, adjunta una captura sin datos personales ni información clínica. Con esos detalles podremos entender mejor el caso y orientarte por nuestros canales de soporte.",
      },
    ],
  },
];

/* ─── Slide visuals ───────────────────────────────────────── */

function SlideVisual({ visual }: { visual: string }) {
  if (visual === "dashboard") {
    return (
      <div className="relative h-full w-full" aria-label="Portátil Medyxia con la información de pacientes, citas y reportes centralizada">
        <img
          src={centralizedPlatformCutout}
          alt="Panel de Medyxia en un portátil, rodeado de accesos a pacientes, citas, historial clínico, reportes y sedes"
          className="absolute bottom-2 right-[2%] h-[90%] w-auto max-w-none object-contain drop-shadow-[0_18px_30px_rgba(0,10,35,.38)] transition-transform duration-700 hover:scale-[1.025]"
          style={{ animation: "medyxia-float 6s ease-in-out infinite" }}
        />
      </div>
    );
  }
  if (visual === "features") {
    return (
      <div className="relative h-full overflow-hidden" aria-label="Tecnología médica y servicios en la nube">
        <div className="absolute inset-x-3 top-12 h-64 rounded-full bg-cyan-300/15 blur-3xl" />
        <div className="absolute right-1 top-16 h-36 w-40 rounded-3xl border border-cyan-200/30 bg-[#073B73]/55 shadow-[0_0_35px_rgba(50,210,255,.35)] backdrop-blur-sm" style={{ animation: "medyxia-float 6s ease-in-out infinite" }}>
          <Cloud size={96} strokeWidth={1.2} className="absolute left-1/2 top-0 -translate-x-1/2 text-cyan-100 drop-shadow-[0_0_13px_rgba(120,235,255,.9)]" />
          <Server size={27} className="absolute left-1/2 top-9 -translate-x-1/2 text-[#A0FF69]" />
          <span className="absolute bottom-4 inset-x-0 text-center text-[11px] font-bold text-white">Medyxia Cloud</span>
        </div>
        <img src={technologyCloudDoctor} alt="Profesional de salud usando una tableta" className="absolute bottom-0 -left-7 z-10 h-[98%] max-w-none object-contain object-bottom drop-shadow-[0_15px_25px_rgba(1,26,55,.35)]" />
        <div className="absolute right-1 top-56 z-20 flex items-center gap-2 rounded-xl border border-cyan-200/30 bg-[#073B73]/80 px-2.5 py-2 text-[10px] font-semibold text-white shadow-lg backdrop-blur-md" style={{ animation: "medyxia-float 5.5s ease-in-out 600ms infinite" }}><Globe size={15} className="text-[#A0FF69]" /> Acceso multi-sede</div>
        <div className="absolute bottom-12 left-1 z-20 flex items-center gap-2 rounded-xl border border-cyan-200/30 bg-[#073B73]/80 px-2.5 py-2 text-[10px] font-semibold text-white shadow-lg backdrop-blur-md" style={{ animation: "medyxia-float 5s ease-in-out 1s infinite" }}><Shield size={15} className="text-[#A0FF69]" /> Datos protegidos</div>
      </div>
    );
  }
  if (visual === "mision") {
    return (
      <div className="relative h-full overflow-hidden" aria-label="Equipo médico y tecnología de salud digital">
        <div className="absolute inset-x-2 top-12 h-64 rounded-full border border-cyan-200/30" style={{ boxShadow: "0 0 44px rgba(110,231,255,.24)" }} />
        <div className="absolute inset-x-10 top-20 h-52 rounded-full bg-cyan-300/15 blur-3xl" />
        <img src={missionMedicalTeam} alt="Profesionales de salud usando tecnología médica" className="absolute bottom-0 left-1/2 h-[97%] max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_15px_25px_rgba(8,31,83,.35)]" />
        <div className="absolute left-0 top-12 flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-semibold text-white shadow-lg backdrop-blur-md" style={{ animation: "medyxia-float 5s ease-in-out infinite" }}>
          <Cloud size={17} className="text-[#7BFFC9]" /> Plataforma en la nube
        </div>
        <div className="absolute right-0 top-24 flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-semibold text-white shadow-lg backdrop-blur-md" style={{ animation: "medyxia-float 5.5s ease-in-out 500ms infinite" }}>
          <Shield size={17} className="text-[#7BFFC9]" /> Datos seguros
        </div>
        <div className="absolute bottom-12 left-1 flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-semibold text-white shadow-lg backdrop-blur-md" style={{ animation: "medyxia-float 6s ease-in-out 1s infinite" }}>
          <Activity size={17} className="text-[#7BFFC9]" /> Mejores decisiones
        </div>
      </div>
    );
  }
  if (visual === "vision") {
    return (
      <div className="relative h-full overflow-hidden" aria-label="Visión de salud digital para Latinoamérica">
        <div className="absolute inset-x-2 top-12 h-64 rounded-full border border-[#A0FF69]/20" style={{ boxShadow: "0 0 44px rgba(160,255,105,.16)" }} />
        <div className="absolute inset-x-8 top-16 h-56 rounded-full bg-cyan-400/10 blur-3xl" />
        <img src={visionLatamHealth} alt="Profesional de salud con tableta frente a un mapa de Latinoamérica" className="absolute bottom-0 left-1/2 h-[98%] max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_15px_25px_rgba(1,15,38,.45)]" />
        <div className="absolute left-0 top-12 flex items-center gap-2 rounded-xl border border-[#A0FF69]/25 bg-[#132640]/80 px-3 py-2 text-[10px] font-semibold text-white shadow-lg backdrop-blur-md" style={{ animation: "medyxia-float 5s ease-in-out infinite" }}>
          <Cloud size={17} className="text-[#A0FF69]" /> Transformación digital
        </div>
        <div className="absolute right-0 top-28 flex items-center gap-2 rounded-xl border border-[#A0FF69]/25 bg-[#132640]/80 px-3 py-2 text-[10px] font-semibold text-white shadow-lg backdrop-blur-md" style={{ animation: "medyxia-float 5.5s ease-in-out 500ms infinite" }}>
          <Globe size={17} className="text-[#A0FF69]" /> Expansión regional
        </div>
        <div className="absolute bottom-12 left-1 flex items-center gap-2 rounded-xl border border-[#A0FF69]/25 bg-[#132640]/80 px-3 py-2 text-[10px] font-semibold text-white shadow-lg backdrop-blur-md" style={{ animation: "medyxia-float 6s ease-in-out 1s infinite" }}>
          <Zap size={17} className="text-[#A0FF69]" /> Innovación tecnológica
        </div>
      </div>
    );
  }
  if (visual === "metrics") {
    return (
      <div className="relative h-full overflow-hidden" aria-label="Profesional de salud consultando indicadores digitales">
        <div className="absolute inset-x-2 top-14 h-60 rounded-full bg-[#18E693]/10 blur-3xl" />
        <img src={resultsMedicalAnalytics} alt="Profesional de salud con tableta y panel de indicadores" className="absolute bottom-0 left-1/2 h-[98%] max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_16px_28px_rgba(1,15,38,.45)]" />
        <div className="absolute bottom-12 left-0 flex items-center gap-2 rounded-xl border border-[#18E693]/30 bg-[#112A3F]/80 px-3 py-2 text-[10px] font-semibold text-white shadow-lg backdrop-blur-md" style={{ animation: "medyxia-float 5s ease-in-out infinite" }}>
          <Users size={17} className="text-[#18E693]" /> Profesionales que confían
        </div>
      </div>
    );
  }
  if (visual === "clients") {
    return (
      <div className="relative h-full w-full" aria-label="Organizaciones que confían en Medyxia">
        <img
          src={organizationsPlatformCutout}
          alt="Portátil con el panel Medyxia, alianzas, tecnología, organizaciones y logos de clientes"
          className="absolute bottom-4 right-[1%] h-[88%] w-auto max-w-none object-contain drop-shadow-[0_16px_28px_rgba(0,12,38,.42)] transition-transform duration-700 hover:scale-[1.025]"
          style={{ animation: "medyxia-float 6.5s ease-in-out infinite" }}
        />
      </div>
    );
  }
  return null;
}

/* ─── Testimonials carousel ──────────────────────────────── */

const TESTIMONIALS = [
  {
    logo: imgColabSanVicente,
    name: "Policlínico San Vicente",
    url: "https://www.policlinicosanvicente.com/",
    quote: "Medyxia transformó la forma en que gestionamos nuestras evaluaciones. Ahora todo es digital, rápido y organizado.",
    doctor: "Dr. Rolando P.",
    role: "Director Médico",
  },
  {
    logo: imgColabLosUrbanos,
    name: "Policlínico Los Urbanos",
    url: "https://policlinicolosurbanos.com/",
    quote: "La digitalización de historias clínicas ha sido un gran avance. Los reportes automáticos nos ahorran muchísimo tiempo.",
    doctor: "Dr. Sergio U.",
    role: "Director Médico",
  },
  {
    logo: imgColabNeovitalis,
    name: "Neovitalis",
    url: "https://cmoneovitalis.com/",
    quote: "Los reportes para empresas ahora se generan en minutos. Esto ha mejorado mucho nuestro servicio al cliente.",
    doctor: "Dr. Renzo B.",
    role: "Director Médico",
  },
  {
    logo: imgColabCanales,
    name: "Policlínico Canales",
    url: "https://policlinicocanales.com/demo/index.php",
    quote: "Con Medyxia nuestros procesos de admisión y certificación son mucho más ágiles. La plataforma es intuitiva y el soporte siempre está disponible.",
    doctor: "Dra. Almendra Jurado",
    role: "Directora Médica",
  },
];

function TestimonialsCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = TESTIMONIALS.length;

  const prev = useCallback(() => setActive((a) => (a - 1 + total) % total), [total]);
  const next = useCallback(() => setActive((a) => (a + 1) % total), [total]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [paused, next]);

  const getIdx = (offset: number) => (active + offset + total) % total;

  return (
    <div
      className="pt-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center gap-2.5 mb-6 px-1">
        <span className="text-sm font-bold text-[#4F6BF6] uppercase tracking-widest">Testimonios</span>
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
      </div>

      {/* Cards row */}
      <div className="relative flex items-stretch gap-4 overflow-hidden">
        {/* Prev button */}
        <button
          onClick={prev}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center hover:bg-[#4F6BF6] hover:border-[#4F6BF6] hover:text-white transition-all duration-200 group"
          style={{ marginLeft: -4 }}
        >
          <ChevronLeft size={16} className="text-slate-500 group-hover:text-white transition-colors" />
        </button>

        <div className="flex gap-4 w-full transition-all duration-500 px-8">
          {[0, 1, 2].map((offset) => {
            const c = TESTIMONIALS[getIdx(offset)];
            const isCenter = offset === 1;
            const Tag = isCenter ? "a" : "div";
            const extraProps = isCenter
              ? { href: c.url, target: "_blank", rel: "noopener noreferrer" }
              : { onClick: () => offset === 0 ? prev() : next() };
            return (
              <Tag
                key={`${active}-${offset}`}
                {...extraProps}
                className={`flex-1 bg-white rounded-2xl border p-6 flex flex-col items-center text-center gap-4 transition-all duration-300 cursor-pointer select-none no-underline
                  ${isCenter
                    ? "border-[#4F6BF6]/30 shadow-xl shadow-indigo-100 scale-[1.03] z-10 hover:shadow-2xl hover:scale-[1.05]"
                    : "border-slate-100 shadow-sm opacity-60 hover:opacity-80 scale-[0.97]"
                  }`}
              >
                <div className="w-20 h-20 shrink-0 flex items-center justify-center">
                  <img src={c.logo} alt={c.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm italic leading-relaxed flex-1">"{c.quote}"</p>
                <div className="border-t border-slate-100 pt-4 w-full">
                  <p className="text-slate-900 text-sm font-bold leading-tight">{c.doctor}</p>
                  <p className="text-[#4F6BF6] text-xs font-medium mt-0.5">{c.role}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{c.name}</p>
                  {isCenter && (
                    <div className="mt-3 inline-flex items-center gap-1.5 text-[#4F6BF6] text-xs font-semibold">
                      <Globe size={11} />
                      Visitar sitio web
                    </div>
                  )}
                </div>
              </Tag>
            );
          })}
        </div>

        {/* Next button */}
        <button
          onClick={next}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center hover:bg-[#4F6BF6] hover:border-[#4F6BF6] hover:text-white transition-all duration-200 group"
          style={{ marginRight: -4 }}
        >
          <ChevronRight size={16} className="text-slate-500 group-hover:text-white transition-colors" />
        </button>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-5">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`transition-all rounded-full ${i === active ? "w-6 h-2 bg-[#4F6BF6]" : "w-2 h-2 bg-slate-300 hover:bg-slate-400"}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── Mini client card (used inside carousel row) ─────────── */

function ClientMiniCard({ name, sector, color }: { name: string; sector: string; color: string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex flex-col gap-4 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
          <Building2 size={18} className="text-slate-500" />
        </div>
        <div>
          <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${color}`}>{sector}</span>
          <p className="text-[10px] text-slate-400 mt-0.5">Cliente Verificado</p>
        </div>
      </div>
      <div>
        <p className="text-sm font-bold text-slate-900 leading-tight">{name}</p>
        <p className="text-xs text-slate-500 mt-1">Operando con Medyxia SST de manera exitosa.</p>
      </div>
    </div>
  );
}

/* ─── Main carousel ───────────────────────────────────────── */

function Carousel({ onDemo }: { onDemo: () => void }) {
  const [active, setActive] = useState(0);
  const [pageVisible, setPageVisible] = useState(true);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const next = useCallback(() => setActive(a => (a + 1) % mainSlides.length), []);
  const prev = useCallback(() => setActive(a => (a - 1 + mainSlides.length) % mainSlides.length), []);

  useEffect(() => {
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  const playing = pageVisible;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(next, 6000);
    return () => window.clearTimeout(timer);
  }, [playing, active, next]);

  return (
    <section className="py-14 px-4 sm:px-6 bg-white" aria-label="Conoce Medyxia">
      <div className="max-w-6xl mx-auto space-y-4">
        <div
          data-playing={playing} data-pause-reason={!pageVisible ? "hidden" : "none"}
          role="region" aria-roledescription="carrusel" aria-label="Presentación de Medyxia"
          className={`motion-carousel relative isolate overflow-hidden rounded-3xl shadow-2xl h-[480px] sm:h-[460px] md:h-[420px] touch-pan-y`}
          onKeyDown={event => {
            if (event.key === "ArrowRight") { event.preventDefault(); next(); }
            if (event.key === "ArrowLeft") { event.preventDefault(); prev(); }
          }}
          onTouchStart={event => { const t = event.touches[0]; touchStart.current = {x: t.clientX, y: t.clientY}; }}
          onTouchEnd={event => {
            const start = touchStart.current; touchStart.current = null;
            if (!start) return;
            const t = event.changedTouches[0]; const dx = t.clientX - start.x; const dy = t.clientY - start.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? next() : prev(); }
          }}
        >
          {mainSlides.map((slide, index) => (
            <div key={slide.id} aria-hidden={index !== active}
              className={`motion-slide absolute inset-0 bg-gradient-to-br ${slide.bg} transition-opacity duration-700 ease-in-out ${index === active ? "opacity-100 z-10" : "opacity-0 pointer-events-none z-0"}`}>
              <div className={`absolute inset-0 grid grid-cols-1 ${slide.visual === "dashboard" ? "md:grid-cols-[44%_56%]" : slide.visual === "features" ? "md:grid-cols-[30%_34%_36%]" : ["mision", "vision", "metrics"].includes(slide.visual) ? "md:grid-cols-[30%_32%_38%]" : "md:grid-cols-2"}`}>
                <div className={`motion-copy flex flex-col justify-center px-8 pt-12 pb-20 sm:px-14 ${["features", "mision", "vision", "metrics"].includes(slide.visual) ? "md:pl-10 md:pr-1" : "md:pl-12 md:pr-2"} z-10 transition-all duration-700 ease-out ${index === active ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}>
                  <span className="text-xs font-bold uppercase tracking-widest mb-4 px-3 py-1.5 rounded-full w-fit" style={{color: slide.accent, background: `${slide.accent}22`}}>{slide.tag}</span>
                  <h2 className={`text-3xl ${slide.visual === "dashboard" ? "sm:text-[30px]" : "sm:text-4xl"} font-extrabold tracking-tight text-white leading-tight mb-4 whitespace-pre-line`}>{slide.visual === "dashboard" ? <>Centraliza la información<br /><span className="text-[#18E693]">de tu organización</span></> : slide.visual === "metrics" ? <>Impacto real<br /><span className="text-[#18E693]">en tu clínica</span></> : slide.title}</h2>
                  <p className="text-white/85 text-sm sm:text-base leading-relaxed mb-7 max-w-sm">{slide.subtitle}</p>
                  <button tabIndex={index === active ? 0 : -1} onClick={onDemo}
                    className="group flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-bold w-fit transition-transform duration-300 hover:-translate-y-1 active:scale-95 "
                    style={{background:slide.accent,color:slide.ctaText,boxShadow:`0 4px 20px ${slide.accent}40`}}>
                    {slide.cta}<ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 " />
                  </button>
                </div>
                <div className={`motion-visual hidden md:block relative z-10 transition-all duration-1000 ease-out ${index === active ? "translate-x-0 scale-100 opacity-100" : "translate-x-12 scale-95 opacity-0"}`}><SlideVisual visual={slide.visual} /></div>
                {slide.visual === "features" && (
                  <div className={`relative z-10 hidden md:flex flex-col justify-center gap-2 pr-7 pb-8 transition-all duration-1000 ease-out ${index === active ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}>
                    <div className="mb-1 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-[#C8FF9C]"><Cloud size={17} /> Infraestructura cloud</div>
                    {[
                      { icon: Shield, label: "Firma electrónica válida", sub: "Certificados con validez legal", color: "#A0FF69" },
                      { icon: Activity, label: "Monitoreo en tiempo real", sub: "KPIs y alertas actualizados al instante", color: "#6EE7F9" },
                      { icon: Database, label: "Historial clínico digital", sub: "Acceso multi-sede desde cualquier dispositivo", color: "#FBBF24" },
                      { icon: Lock, label: "Seguridad desde el diseño", sub: "Controles definidos para cada implementación", color: "#D8A4FF" },
                    ].map(({ icon: Icon, label, sub, color }, featureIndex) => (
                      <div key={label} className="group flex items-center gap-3 rounded-2xl border border-white/20 bg-[#073B73]/45 px-3 py-3 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-x-1 hover:border-cyan-100/50 hover:bg-[#0A4D88]/75" style={{ animation: index === active ? "medyxia-enter 650ms ease-out backwards" : "none", animationDelay: `${featureIndex * 90}ms` }}>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110" style={{ color, background: `${color}24` }}><Icon size={19} /></span>
                        <span className="min-w-0 flex-1"><strong className="block text-[13px] leading-tight text-white">{label}</strong><span className="mt-0.5 block text-[10px] leading-tight text-white/70">{sub}</span></span>
                        <ChevronRight size={15} className="shrink-0 text-white/60 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    ))}
                  </div>
                )}
                {slide.visual === "mision" && (
                  <div className={`relative z-10 hidden md:flex items-center pr-9 pb-5 transition-all duration-1000 ease-out ${index === active ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}>
                    <div className="w-full rounded-3xl border border-white/20 bg-white/10 px-6 py-6 shadow-2xl backdrop-blur-md transition-transform duration-500 hover:-translate-y-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="text-5xl leading-none font-serif text-[#7BFFC9]/70" aria-hidden="true">“</span>
                          <div><p className="text-xs font-extrabold uppercase tracking-widest text-[#A9FFE0]">Misión</p><span className="mt-2 block h-0.5 w-9 rounded-full bg-[#7BFFC9]" /></div>
                        </div>
                        <Heart size={20} className="shrink-0 text-[#7BFFC9]" />
                      </div>
                      <p className="mt-4 text-[13px] leading-relaxed text-white/90">
                        Brindar soluciones tecnológicas integrales, innovadoras y seguras que permitan a las empresas optimizar sus procesos, mejorar su gestión y alcanzar sus objetivos mediante el desarrollo de software, servicios tecnológicos y herramientas digitales adaptadas a sus necesidades.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {["Software a medida", "Innovación", "Seguridad"].map(tag => <span key={tag} className="rounded-full border border-[#7BFFC9]/25 bg-[#7BFFC9]/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-[#B5FFE7]">{tag}</span>)}
                      </div>
                    </div>
                  </div>
                )}
                {slide.visual === "vision" && (
                  <div className={`relative z-10 hidden md:flex items-center pr-9 pb-5 transition-all duration-1000 ease-out ${index === active ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}>
                    <div className="w-full rounded-3xl border border-white/20 bg-white/10 px-6 py-6 shadow-2xl backdrop-blur-md transition-transform duration-500 hover:-translate-y-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#A0FF69]/30 bg-[#A0FF69]/10 text-[#A0FF69]"><Globe size={22} /></span>
                          <div><p className="text-xs font-extrabold uppercase tracking-widest text-[#BEFF8B]">Visión</p><span className="mt-2 block h-0.5 w-9 rounded-full bg-[#A0FF69]" /></div>
                        </div>
                        <span className="text-5xl leading-none font-serif text-[#A0FF69]/70" aria-hidden="true">“</span>
                      </div>
                      <p className="mt-4 text-[13px] leading-relaxed text-white/90">
                        Ser una empresa tecnológica referente en el Perú y Latinoamérica, reconocida por desarrollar soluciones digitales innovadoras, confiables y accesibles que impulsen la transformación y el crecimiento de las organizaciones.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {["Perú & Latam", "Referentes", "Crecimiento"].map(tag => <span key={tag} className="rounded-full border border-[#A0FF69]/30 bg-[#A0FF69]/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-[#C9FFA8]">{tag}</span>)}
                      </div>
                    </div>
                  </div>
                )}
                {slide.visual === "metrics" && (
                  <div className={`relative z-10 hidden md:flex flex-col justify-center gap-3 pr-9 pb-9 transition-all duration-1000 ease-out ${index === active ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}>
                    <p className="text-right text-[10px] font-bold uppercase tracking-[0.2em] text-[#A9FFE0]">Resultados que se pueden ver</p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { val: "+10K", label: "Certificados emitidos", icon: FileText, color: "#18E693" },
                        { val: "+300h", label: "Ahorradas al mes", icon: Clock, color: "#38BDF8" },
                        { val: "+50", label: "Clínicas afiliadas", icon: Building2, color: "#A0FF69" },
                        { val: "98%", label: "Satisfacción de clientes", icon: Heart, color: "#FBBF24" },
                      ].map(({ val, label, icon: Icon, color }, metricIndex) => (
                        <div key={label} className="group rounded-2xl border border-white/20 bg-white/10 px-3 py-4 text-center shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/15" style={{ animation: index === active ? "medyxia-enter 650ms ease-out backwards" : "none", animationDelay: `${metricIndex * 90}ms` }}>
                          <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl" style={{ color, background: `${color}24` }}><Icon size={18} /></span>
                          <strong className="mt-2 block text-2xl leading-none text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{val}</strong>
                          <span className="mt-1.5 block text-[10px] leading-tight text-white/70">{label}</span>
                          <span className="mx-auto mt-2 block h-0.5 w-7 rounded-full transition-all duration-300 group-hover:w-12" style={{ background: color }} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="absolute inset-0 opacity-5 pointer-events-none" style={{backgroundImage:"radial-gradient(circle at 70% 50%, white 1px, transparent 1px)",backgroundSize:"28px 28px"}} />
            </div>
          ))}
          <p className="sr-only" aria-live={playing ? "off" : "polite"}>Diapositiva {active + 1} de {mainSlides.length}: {mainSlides[active].tag}</p>
        </div>
        <TestimonialsCarousel />
      </div>
    </section>
  );
}

/* ─── Planes modal ────────────────────────────────────────── */

const WA_URL = "https://wa.me/51933231597?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20los%20planes%20de%20Medyxia.";

function PlanesModal({ onClose, onSelect }: { onClose: () => void; onSelect: (plan: string) => void }) {
  const dialog = useDialog(onClose);
  const plans = [
    {
      tag: "Recomendado",
      tagEmoji: "⭐",
      name: "Plan Básico",
      price: "S/ 500.00",
      billing: "mensual",
      highlight: false,
      accent: "#4F6BF6",
      border: "rgba(79,107,246,0.5)",
      glow: "rgba(79,107,246,0.15)",
      features: [
        "Registro de pacientes",
        "Historias clínicas digitales",
        "Gestión básica de exámenes",
        "Dashboard con indicadores en tiempo real",
        "Soporte por WhatsApp",
        "Reportes automáticos",
        "BackUp 1 vez cada 3 días (almacenamiento limitado)",
        "Gestión completa de medicina ocupacional",
      ],
      cta: "Consultar Plan Básico",
    },
    {
      tag: "Más solicitado",
      tagEmoji: "🚀",
      name: "Plan Profesional",
      price: "S/ 650.00",
      billing: "mensual",
      highlight: true,
      accent: "#A855F7",
      border: "rgba(168,85,247,0.6)",
      glow: "rgba(168,85,247,0.18)",
      features: [
        "Todo lo del Plan Básico",
        "Gestión completa de medicina ocupacional",
        "BackUp 24/7 (almacenamiento ilimitado)",
        "Certificación SSL",
        "Conexión AWS (nube)",
        "Actualizaciones continuas",
      ],
      cta: "Consultar Plan Profesional",
    },
    {
      tag: "Pago Extra",
      tagNote: "(Muy importante)",
      tagEmoji: "🔧",
      name: "Implementación",
      price: "S/ 350.00",
      billing: "pago único",
      highlight: false,
      accent: "#F59E0B",
      border: "rgba(245,158,11,0.5)",
      glow: "rgba(245,158,11,0.12)",
      features: [
        "Apertura de espacio en la nube",
        "Configuración del sistema",
        "Capacitación al equipo",
        "Puesta en marcha",
      ],
      extra: "7 días GRATIS + capacitación incluida 🎁",
      extraNote: "Para clínicas grandes o con alto volumen",
      cta: "Consultar Implementación",
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4"
      style={{ background: "rgba(5,13,40,0.80)", backdropFilter: "blur(10px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialog} role="dialog" aria-modal="true" aria-label="Planes de Medyxia" className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl relative"
        style={{
          background: "linear-gradient(160deg, #060D2A 0%, #0D1B45 60%, #0A2251 100%)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(79,107,246,0.15)",
        }}
      >
        {/* Dot grid */}
        <div className="absolute inset-0 rounded-3xl pointer-events-none opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        {/* Top glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(79,107,246,0.18) 0%, transparent 70%)" }} />

        {/* Header */}
        <div className="relative grid gap-4 px-6 pt-12 pb-6 sm:grid-cols-[230px_minmax(0,1fr)] sm:items-center sm:gap-6 sm:px-8">
          <div className="flex flex-col items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#18E693] sm:self-center">
            <img src={imgLogo} alt="Medyxia" className="h-6 w-6 object-contain" style={{ filter: "brightness(0) invert(1)" }} />
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#18E693] animate-pulse" />
              Nuestros Planes
            </span>
          </div>
          <div className="text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Elige el plan ideal para tu clínica
            </h2>
            <p className="text-white/50 text-sm mt-2 max-w-md">
              Contáctanos y te asesoramos sin compromiso. Adaptamos cada plan a tus necesidades.
            </p>
          </div>
          <button
            onClick={onClose} aria-label="Cerrar planes"
            className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-105"
            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
          >
            <X size={15} className="text-white/60" />
          </button>
        </div>

        {/* Plans grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4 px-6 pb-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="relative rounded-2xl flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1"
              style={{
                background: plan.highlight
                  ? `linear-gradient(160deg, rgba(168,85,247,0.15), rgba(79,107,246,0.10))`
                  : "rgba(255,255,255,0.04)",
                border: `1.5px solid ${plan.border}`,
                boxShadow: `0 8px 32px ${plan.glow}`,
              }}
            >
              {/* Top accent bar */}
              <div className="h-1 w-full" style={{ background: plan.accent }} />

              <div className="p-6 flex flex-col gap-4 flex-1">
                {/* Tag */}
                <div className="flex items-center gap-2">
                  <span className="text-lg">{plan.tagEmoji}</span>
                  <div className="flex items-center gap-1.5 whitespace-nowrap">
                    <span
                      className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest px-1.5 sm:px-2 py-0.5 rounded-full"
                      style={{ background: `${plan.accent}22`, color: plan.accent, border: `1px solid ${plan.accent}44` }}
                    >
                      {plan.tag}
                    </span>
                    {"tagNote" in plan && <span className="text-[9px] sm:text-[10px] font-semibold text-white/60">{plan.tagNote}</span>}
                  </div>
                </div>

                {/* Name */}
                <h3 className="text-lg font-extrabold text-white leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {plan.name}
                </h3>

                {/* Price */}
                <div
                  className="rounded-xl px-4 py-4 text-center"
                  style={{ background: `${plan.accent}18`, border: `1px solid ${plan.accent}33` }}
                >
                  <p className="text-white/55 text-[10px] font-bold uppercase tracking-widest">Precio</p>
                  <p className="text-2xl font-extrabold mt-1" style={{ color: plan.accent, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{plan.price}</p>
                  <p className="text-white/80 text-xs font-semibold mt-0.5">{plan.billing} + IGV (18%)</p>
                </div>

                {/* Features */}
                <div className="flex-1">
                  <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-3">Incluye:</p>
                  <ul className="space-y-2">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-xs text-white/75 leading-relaxed">
                        <div className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{ background: `${plan.accent}25` }}>
                          <Check size={9} style={{ color: plan.accent }} strokeWidth={3} />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Extra offer badge */}
                {plan.extra && (
                  <div
                    className="rounded-xl px-4 py-3 text-center"
                    style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.3)" }}
                  >
                    <p className="text-[#F59E0B] text-xs font-bold leading-snug">🔥 OFERTA</p>
                    <p className="text-white text-xs font-semibold mt-0.5 leading-snug">"{plan.extra}"</p>
                    {plan.extraNote && <p className="text-white/40 text-[10px] mt-1">{plan.extraNote}</p>}
                  </div>
                )}

                {/* CTA */}
                <button
                  onClick={() => onSelect(plan.name)}
                  aria-label={`Consultar ${plan.name}`}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-200 hover:scale-[1.03] hover:brightness-110 no-underline"
                  style={{
                    background: plan.highlight
                      ? `linear-gradient(135deg, ${plan.accent}, #4F6BF6)`
                      : `${plan.accent}22`,
                    color: plan.highlight ? "#fff" : plan.accent,
                    border: `1.5px solid ${plan.border}`,
                    boxShadow: plan.highlight ? `0 4px 18px ${plan.glow}` : "none",
                  }}
                >
                  <MessageCircle size={14} />
                  Consultar este plan
                </button>
                <p className="text-center text-[11px] leading-relaxed text-white/55">
                  Déjanos tus datos y un asesor te explicará el plan y los siguientes pasos.
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="text-center pb-6 px-6">
          <p className="text-white/30 text-xs">
            Selecciona un plan para registrar tu interés ·{" "}
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="text-[#18E693] underline underline-offset-2 hover:text-[#18E693]/80">
              WhatsApp directo
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Demo modal ──────────────────────────────────────────── */

function DemoField({
  id, label, placeholder, required = true, type = "text", value, onChange,
}: {
  id: string; label: string; placeholder: string; required?: boolean;
  type?: string; value: string; onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="relative">
      <label htmlFor={id} className="block text-xs font-semibold mb-1.5" style={{ color: "#0A1B3D" }}>
        {label}{required && <span className="text-rose-500 ml-0.5">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full px-4 py-3 text-sm rounded-xl transition-all outline-none placeholder:text-slate-400 text-slate-700"
        style={{
          background: focused ? "#fff" : "#F8FAFF",
          border: `1.5px solid ${focused ? "#0284C7" : "#E0E7FF"}`,
          boxShadow: focused ? "0 0 0 3px rgba(2,132,199,0.12)" : "none",
        }}
      />
    </div>
  );
}

function DemoModal({ onClose, initialEmail = "", initialMessage = "", planInterest = "" }: { onClose: () => void; initialEmail?: string; initialMessage?: string; planInterest?: string }) {
  const isPlanRequest = Boolean(planInterest);
  const [form, setForm] = useState({
    name: "", email: initialEmail, empresa: "", colaboradores: "", telefono: "", mensaje: initialMessage, acepto: false,
  });
  const [sent, setSent] = useState(false);
  const [saved, setSaved] = useState<SavedSubmission | null>(null);
  const [error, setError] = useState("");
  const requestId = useRef(crypto.randomUUID());
  const sending = useRef(false);
  const dialog = useDialog(() => { if (!sending.current) onClose(); });
  const [submitting, setSubmitting] = useState(false);

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.acepto || sending.current) return;
    sending.current=true; setSubmitting(true); setError("");
    try {
      const result = await submitForm('demo', {...form, requestId: requestId.current});
      setSaved(result); setSent(true);
    } catch (error) {
      const apiError = error as ApiError;
      setError([apiError.message, ...Object.values(apiError.fields).flat()].join(' '));
    } finally { sending.current=false; setSubmitting(false); }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: "rgba(5,13,31,0.75)", backdropFilter: "blur(8px)" }}
      onClick={(e) => e.target === e.currentTarget && !submitting && onClose()}
    >
      <div
        ref={dialog} role="dialog" aria-modal="true" aria-label={isPlanRequest ? "Consultar plan" : "Solicitar demostración"} className="w-full flex overflow-hidden"
        style={{
          maxWidth: 900,
          maxHeight: "92vh",
          borderRadius: 24,
          boxShadow: "0 32px 80px rgba(2,132,199,0.25), 0 8px 32px rgba(0,0,0,0.4)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* ── Left panel ── */}
        <div
          className="relative hidden md:flex flex-col justify-between p-8 shrink-0 overflow-hidden"
          style={{
            width: 300,
            background: "linear-gradient(160deg, #061230 0%, #0A2251 60%, #0369A1 100%)",
          }}
        >
          {/* Glows */}
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(24,230,147,0.15) 0%, transparent 70%)" }} />
          <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(2,132,199,0.2) 0%, transparent 70%)" }} />
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />

          <div className="relative flex flex-col gap-7">
            {/* Logo + nombre */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={imgLogo} alt="Medyxia" className="h-9 object-contain shrink-0" style={{ filter: "brightness(0) invert(1)" }} />
                <div>
                  <p className="text-white text-sm font-extrabold leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Medyxia</p>
                  <p className="text-white/50 text-[10px] leading-tight">Tecnología en Salud</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-white text-xl font-extrabold leading-snug mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Digitaliza tu clínica ocupacional hoy
              </h3>
              <p className="text-white/55 text-xs leading-relaxed">
                Únete a más de 50 clínicas que ya operan con Medyxia en todo el Perú.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-3">
              {[
                { icon: Shield,   text: "Diseñado para flujos de medicina ocupacional" },
                { icon: Zap,      text: "Implementación en 5–10 días hábiles" },
                { icon: Clock,    text: "Soporte técnico disponible 24/7" },
                { icon: Database, text: "Migración segura de historias clínicas" },
                { icon: Globe,    text: "Acceso cloud desde cualquier dispositivo" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(24,230,147,0.15)" }}>
                    <Icon size={13} className="text-[#18E693]" />
                  </div>
                  <p className="text-white/75 text-xs leading-snug">{text}</p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 pt-1 pb-2">
              {[
                { val: "+50",  label: "Clínicas" },
                { val: "98%",  label: "Satisfacción" },
                { val: "+10K", label: "Certificados" },
              ].map(({ val, label }) => (
                <div key={label} className="text-center rounded-xl py-3 px-2" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}>
                  <p className="text-[#18E693] text-lg font-extrabold leading-none" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{val}</p>
                  <p className="text-white/55 text-[9px] mt-1 leading-tight">{label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── Right panel (form) ── */}
        <div className="flex-1 flex flex-col overflow-y-auto" style={{ background: "#FAFBFF" }}>
          {/* Header */}
          <div className="relative flex items-center justify-center px-8 py-4 shrink-0" style={{ borderBottom: "1px solid #E8EEFF", background: "#fff" }}>
            {/* logo móvil */}
            <img src={imgLogo} alt="Medyxia" className="hidden sm:block h-6 object-contain absolute left-8 md:hidden" />
            <div className="text-center">
              <p className="text-lg font-extrabold text-[#0A1B3D]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {isPlanRequest ? "Consultar este plan" : "Solicitar Demostración"}
              </p>
              <div className="flex items-center justify-center gap-1.5 mt-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-[11px] text-slate-400">{isPlanRequest ? `Interés en ${planInterest}` : "Conoce nuestra plataforma"}</p>
              </div>
            </div>
            <button
              aria-label={isPlanRequest ? "Cerrar solicitud de plan" : "Cerrar solicitud de demo"} disabled={submitting} onClick={onClose}
              className="absolute right-6 top-5 w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-105"
              style={{ background: "#F1F5FF", border: "1px solid #E0E7FF" }}
            >
              <X size={14} className="text-slate-500" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 px-5 sm:px-8 py-4">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full py-10 text-center">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                  style={{ background: "linear-gradient(135deg, #18E693, #0DBF77)", boxShadow: "0 8px 30px rgba(24,230,147,0.4)" }}
                >
                  <CheckCircle size={36} className="text-white" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#0A1B3D] mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Solicitud registrada
                </h3>
                <p className="text-slate-500 text-sm max-w-xs leading-relaxed mb-2">
                  Tu solicitud se guardó correctamente. Conserva el código de seguimiento:
                </p>
                <p className="text-xs text-slate-400 mb-8"><strong className="font-mono text-sky-700">{saved?.reference}</strong></p>
                <div className="flex gap-3">
                  <button
                    aria-label={isPlanRequest ? "Cerrar solicitud de plan" : "Cerrar solicitud de demo"} disabled={submitting} onClick={onClose}
                    className="px-6 py-2.5 text-sm font-bold rounded-xl transition-all hover:brightness-105"
                    style={{ background: "linear-gradient(135deg, #0284C7, #0369A1)", color: "#fff", boxShadow: "0 4px 14px rgba(2,132,199,0.35)" }}
                  >
                    Entendido
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && <p role="alert" className="p-3 rounded-lg bg-red-50 text-red-800 text-sm">{error}</p>}
                {/* Contact strip */}
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-3 py-2.5 mb-1 rounded-xl" style={{ background: "#EEF2FF" }}>
                  {[
                    { icon: Mail,  text: "medyxia.tecnosalud@gmail.com" },
                    { icon: Phone, text: "+51 933 231 597" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0" style={{ background: "#0284C7" }}>
                        <Icon size={12} className="text-white" />
                      </div>
                      <span className="text-[11px] font-semibold text-[#0A1B3D]">{text}</span>
                    </div>
                  ))}
                </div>

                <div className="mb-1 pb-3" style={{ borderBottom: "1px solid #E8EEFF" }}>
                  <h2 className="text-base font-extrabold text-[#0A1B3D]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Completa el formulario
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Completa los campos obligatorios para registrar tu solicitud.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <DemoField id="name" label="Nombre completo" placeholder="Ej. Juan Pérez" value={form.name} onChange={set("name")} />
                  <DemoField id="telefono" label="Teléfono / WhatsApp" placeholder="+51 933 231 597" type="tel" value={form.telefono} onChange={set("telefono")} />
                </div>

                <DemoField id="email" label="Correo electrónico corporativo" placeholder="juan.perez@empresa.com" type="email" value={form.email} onChange={set("email")} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <DemoField id="empresa" label="Nombre de la empresa / clínica" placeholder="Ej. Policlínico San Vicente" value={form.empresa} onChange={set("empresa")} />
                  <DemoField id="colaboradores" label="N° de colaboradores" placeholder="Ej. 150" required={false} value={form.colaboradores} onChange={set("colaboradores")} />
                </div>

                <div>
                  <label htmlFor="demo-message" className="block text-xs font-semibold mb-1.5 text-[#0A1B3D]">
                    Mensaje o requerimiento especial
                  </label>
                  <textarea
                    id="demo-message" rows={3}
                    value={form.mensaje}
                    onChange={(e) => setForm((f) => ({ ...f, mensaje: e.target.value }))}
                    placeholder="Cuéntanos brevemente sobre las necesidades de salud ocupacional de tu clínica..."
                    className="w-full px-4 py-3 text-sm rounded-xl transition-all outline-none resize-none placeholder:text-slate-400 text-slate-700"
                    style={{ background: "#F8FAFF", border: "1.5px solid #E0E7FF" }}
                    onFocus={(e) => { e.target.style.borderColor = "#0284C7"; e.target.style.boxShadow = "0 0 0 3px rgba(2,132,199,0.12)"; e.target.style.background = "#fff"; }}
                    onBlur={(e) => { e.target.style.borderColor = "#E0E7FF"; e.target.style.boxShadow = "none"; e.target.style.background = "#F8FAFF"; }}
                  />
                </div>

                {/* Checkbox */}
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input type="checkbox" required checked={form.acepto} onChange={e=>setForm(f=>({...f,acepto:e.target.checked}))} className="mt-0.5 w-5 h-5 accent-sky-600 shrink-0" />
                  <span className="text-xs text-slate-500 leading-relaxed group-hover:text-slate-700 transition-colors">
                    {isPlanRequest ? "Solicito que Medyxia utilice estos datos para atender mi consulta sobre este plan." : "Solicito que Medyxia utilice estos datos para atender mi solicitud de demostración."}
                  </span>
                </label>
                <a href="/privacidad/" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-sky-700 underline underline-offset-2 hover:text-sky-900">Leer la Política de privacidad</a>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={!form.acepto || submitting}
                  className="w-full py-4 text-sm font-bold rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 hover:brightness-105 active:scale-[0.99]"
                  style={{
                    background: form.acepto ? "linear-gradient(135deg, #18E693, #0DBF77)" : "#E0E7FF",
                    color: form.acepto ? "#061230" : "#94A3B8",
                    boxShadow: form.acepto ? "0 4px 20px rgba(24,230,147,0.4)" : "none",
                  }}
                >
                  {submitting ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-[#061230]/30 border-t-[#061230] animate-spin" />
                      Enviando solicitud...
                    </>
                  ) : (
                    <>
                      <Sparkles size={15} />
                      {isPlanRequest ? "Enviar solicitud de plan" : "Solicitar Demostración Gratuita"}
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>

                <p className="text-center text-[10px] text-slate-400">
                  Recibirás un código cuando la solicitud se guarde correctamente.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── FAQ accordion ───────────────────────────────────────── */

function FaqSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const category = faqCategories[activeTab];

  return (
    <section id="faq" className="py-20 px-6 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #F1F5FB 0%, #F8FAFC 100%)" }}>
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(79,107,246,0.07) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(24,230,147,0.06) 0%, transparent 70%)" }} />

      <div className="max-w-5xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 items-start">

          {/* ── Left panel ── */}
          <div
            className="rounded-3xl p-7 flex flex-col gap-5 relative overflow-hidden lg:sticky lg:top-8"
            style={{ background: "linear-gradient(155deg, #001368 0%, #0A2251 55%, #0369A1 100%)" }}
          >
            <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(24,230,147,0.12) 0%, transparent 70%)" }} />

            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-[#18E693] w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#18E693] animate-pulse" />
              ¿Tienes dudas?
            </span>

            <div>
              <h2 className="text-3xl font-extrabold text-white leading-tight mb-0.5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Preguntas</h2>
              <h2 className="text-3xl font-extrabold leading-tight italic" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#18E693" }}>Frecuentes</h2>
            </div>

            <p className="text-white/60 text-sm leading-relaxed">
              Resolvemos las dudas más comunes sobre nuestra plataforma. Si no encuentras lo que buscas, nuestro equipo está listo para ayudarte.
            </p>

            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Zap,    label: "Respuesta rápida" },
                { icon: Shield, label: "Confidencial y seguro" },
                { icon: Users,  label: "Atención personalizada" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 text-center p-2 rounded-xl" style={{ background: "rgba(255,255,255,0.05)" }}>
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "rgba(24,230,147,0.15)" }}>
                    <Icon size={13} className="text-[#18E693]" />
                  </div>
                  <span className="text-white/50 text-[9px] font-semibold leading-tight">{label}</span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/51933231597"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-200 hover:brightness-110 hover:scale-[1.02] group mt-1"
              style={{ background: "rgba(255,255,255,0.09)", border: "1.5px solid rgba(255,255,255,0.16)" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(24,230,147,0.18)" }}>
                  <MessageCircle size={15} className="text-[#18E693]" />
                </div>
                <div>
                  <p className="text-white text-sm font-bold leading-tight">Conversa con nosotros</p>
                  <p className="text-white/40 text-[10px]">WhatsApp · Respuesta inmediata</p>
                </div>
              </div>
              <ArrowRight size={15} className="text-white/30 group-hover:text-[#18E693] group-hover:translate-x-1 transition-all shrink-0" />
            </a>
          </div>

          {/* ── Right panel: category tabs + accordions ── */}
          <div className="flex flex-col gap-4">

            {/* Category tabs — above accordions */}
            <div className="flex gap-2 flex-wrap">
              {faqCategories.map((cat, i) => (
                <button
                  key={cat.label}
                  onClick={() => { setActiveTab(i); setOpenIdx(0); }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200"
                  style={{
                    background: activeTab === i ? "#4F6BF6" : "#fff",
                    color: activeTab === i ? "#fff" : "#64748B",
                    border: `1.5px solid ${activeTab === i ? "#4F6BF6" : "#E2E8F0"}`,
                    boxShadow: activeTab === i ? "0 4px 14px rgba(79,107,246,0.3)" : "0 1px 3px rgba(0,0,0,0.04)",
                    transform: activeTab === i ? "scale(1.03)" : "scale(1)",
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: activeTab === i ? "#fff" : "#CBD5E1" }}
                  />
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Accordions */}
            <div className="space-y-2.5">
            {category.items.map((item, i) => {
              const isOpen = openIdx === i;
              const num = String(i + 1).padStart(2, "0");
              return (
                <div
                  key={i}
                  className="rounded-2xl border overflow-hidden transition-all duration-300"
                  style={{
                    background: isOpen ? "#fff" : "#fff",
                    border: isOpen ? "1.5px solid rgba(79,107,246,0.35)" : "1.5px solid #E2E8F0",
                    boxShadow: isOpen ? "0 8px 30px rgba(79,107,246,0.10)" : "0 1px 4px rgba(0,0,0,0.04)",
                  }}
                >
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                    className="w-full flex items-center gap-4 px-6 py-5 text-left group"
                  >
                    {/* Number */}
                    <span
                      className="text-xs font-black shrink-0 transition-colors duration-200"
                      style={{ color: isOpen ? "#4F6BF6" : "#CBD5E1", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {num}
                    </span>

                    {/* Question */}
                    <p
                      className="flex-1 text-sm font-bold leading-snug transition-colors duration-200"
                      style={{ color: isOpen ? "#4F6BF6" : "#0A1B3D" }}
                    >
                      {item.q}
                    </p>

                    {/* Chevron */}
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
                      style={{
                        background: isOpen ? "#4F6BF6" : "#F1F5F9",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    >
                      <ChevronDown size={15} style={{ color: isOpen ? "#fff" : "#94A3B8" }} />
                    </div>
                  </button>

                  {/* Answer */}
                  <div
                    className="overflow-hidden"
                    style={{
                      maxHeight: isOpen ? "300px" : "0px",
                      opacity: isOpen ? 1 : 0,
                      transition: "max-height 0.35s ease, opacity 0.25s ease",
                    }}
                  >
                    <div className="px-6 pb-5 flex gap-4">
                      <div className="w-[2px] rounded-full shrink-0 self-stretch" style={{ background: "linear-gradient(180deg, #4F6BF6, transparent)" }} />
                      <p className="text-slate-500 text-sm leading-relaxed">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Main Landing component ──────────────────────────────── */

/* ─── Chatbot FAQ data ───────────────────────────────────────── */

const FAQ_BOT = [
  {
    q: "¿Qué es Medyxia?",
    a: "Medyxia es una empresa peruana de tecnología que ofrece software de gestión para clínicas de medicina ocupacional y soluciones TI integrales: desarrollo de software, redes, cloud, ciberseguridad, automatización y más.",
  },
  {
    q: "¿Cómo solicitar una demo?",
    a: "Puedes solicitar tu demo gratuita haciendo clic en \"Solicita Demo\" en la parte superior de la página, o escribirnos a medyxia.tecnosalud@gmail.com. ¡Te contactamos en menos de 24 horas!",
  },
  {
    q: "¿Qué servicios ofrecen?",
    a: "Ofrecemos:\n• Software para medicina ocupacional\n• Desarrollo de software a medida\n• Soporte técnico presencial y remoto\n• Redes LAN y Wi-Fi corporativo\n• Servicios en la nube (AWS, Azure)\n• Ciberseguridad\n• Automatización de procesos\n• Consultoría TI",
  },
  {
    q: "¿Cuánto cuesta el software?",
    a: "Contamos con planes flexibles según el tamaño de tu organización. Solicita tu demo para que nuestro equipo te presente la propuesta más adecuada, sin compromiso.",
  },
  {
    q: "¿Tienen soporte técnico?",
    a: "Sí, brindamos soporte técnico 24/7 a nuestros clientes. Puedes comunicarte por WhatsApp, correo electrónico (medyxia.tecnosalud@gmail.com) o llamarnos al +51 933 231 597.",
  },
  {
    q: "¿Dónde están ubicados?",
    a: "Nuestra sede está en Av. Mariscal Benavides Nro. 138, San Vicente - Cañete, Perú. Sin embargo, brindamos servicios a nivel nacional con soporte remoto disponible en todo el país.",
  },
];

type MascotExpression = "happy" | "wink" | "surprised" | "sleepy" | "excited" | "curious" | "sad" | "angry" | "content";
type BotMsg = { from: "bot" | "user"; text: string; id: number; expression?: MascotExpression };
type ChatPhase = "idle" | "await_name" | "await_contact" | "done";

function isValidChatContact(value: string): boolean {
  const contact = value.trim();
  if (contact.includes("@")) return /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)*\.[a-zA-Z]{2,}$/.test(contact);
  const phone = contact.replace(/[ ()-]/g, "");
  return /^9\d{8}$/.test(phone) || /^\+519\d{8}$/.test(phone) || /^\+[1-9]\d{7,14}$/.test(phone);
}

const mascotFaces: Record<MascotExpression, { position: string; label: string }> = {
  happy: { position: "0% 0%", label: "feliz" },
  wink: { position: "50% 0%", label: "guiñando un ojo" },
  surprised: { position: "100% 0%", label: "sorprendida" },
  sleepy: { position: "0% 50%", label: "dormida" },
  excited: { position: "50% 50%", label: "emocionada" },
  curious: { position: "100% 50%", label: "curiosa" },
  sad: { position: "0% 100%", label: "triste" },
  angry: { position: "50% 100%", label: "enojada" },
  content: { position: "100% 100%", label: "contenta" },
};

function MascotAvatar({ expression = "happy", full = false, className = "" }: { expression?: MascotExpression; full?: boolean; className?: string }) {
  if (full) return <img src={mascotFull} alt="Maya, mascota de Medyxia" className={`mascot-avatar mascot-full object-contain ${className}`} />;
  return (
    <span
      role="img"
      aria-label={`Maya ${mascotFaces[expression].label}`}
      className={`mascot-avatar ${className}`}
      style={{
        backgroundImage: `url(${mascotExpressions})`,
        backgroundSize: "300% 300%",
        backgroundPosition: mascotFaces[expression].position,
      }}
    />
  );
}

/* ─── ChatBot component ──────────────────────────────────────── */

function ChatBot({ onDemo }: { onDemo: () => void }) {
  const [open, setOpen] = useState(false);
  const [idle, setIdle] = useState(false);
  const [hasSeenWelcome, setHasSeenWelcome] = useState(false);
  const [phase, setPhase] = useState<ChatPhase>("idle");
  const [contactName, setContactName] = useState("");
  const [savingContact, setSavingContact] = useState(false);
  const savingContactRef = useRef(false);
  const inquiryRef = useRef("");
  const pendingContactRef = useRef<{ contact: string; requestId: string } | null>(null);
  const [messages, setMessages] = useState<BotMsg[]>([
    {
      from: "bot",
      id: 0,
      expression: "happy",
      text: "¡Hola! 👋 Soy Maya, tu asistente virtual de Medyxia.\n\nEstoy aquí para responder tus dudas sobre nuestra plataforma de medicina ocupacional. Selecciona una pregunta o escríbeme directamente. 😊",
    },
  ]);
  const [input, setInput] = useState("");
  const [showFaq, setShowFaq] = useState(true);
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const latestBotExpression = [...messages].reverse().find((message) => message.from === "bot")?.expression ?? "happy";
  const currentExpression = idle ? "sleepy" : typing ? "curious" : latestBotExpression;

  useEffect(() => {
    if (!open) return;
    setIdle(false);
    const timer = window.setTimeout(() => setIdle(true), 45000);
    return () => window.clearTimeout(timer);
  }, [open, messages, typing, input]);

  useEffect(() => {
    if (open) {
      if (messages.length === 1 && !typing) messagesRef.current?.scrollTo({ top: 0 });
      else bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  const handleFaq = (item: (typeof FAQ_BOT)[0]) => {
    setShowFaq(false);
    setMessages((p) => [...p, { from: "user", text: item.q, id: Date.now() }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const faqExpressions: MascotExpression[] = ["happy", "excited", "surprised", "curious", "content", "wink"];
      const expression = faqExpressions[FAQ_BOT.indexOf(item)] ?? "happy";
      setMessages((p) => [...p, { from: "bot", text: item.a, id: Date.now(), expression }]);
      setTimeout(() => {
        setTyping(true);
        setTimeout(() => {
          setTyping(false);
          setMessages((p) => [...p, { from: "bot", text: "¿Tienes alguna otra consulta? Estoy aquí para ayudarte 😊", id: Date.now(), expression: "happy" }]);
          setShowFaq(true);
        }, 700);
      }, 1000);
    }, 950);
  };

  const handleSend = async () => {
    const txt = input.trim();
    if (!txt || typing || savingContactRef.current) return;
    if (phase === "await_contact" && !isValidChatContact(txt)) {
      setMessages((p) => [...p, {
        from: "bot", id: Date.now(), expression: "curious",
        text: "Escribe un correo con formato válido (por ejemplo, nombre@empresa.com) o un WhatsApp peruano de 9 dígitos que empiece en 9. Si usas otro país, incluye el prefijo + y el código de país.",
      }]);
      return;
    }
    setInput("");
    setShowFaq(false);
    setMessages((p) => [...p, { from: "user", text: txt, id: Date.now() }]);

    if (phase === "idle") {
      inquiryRef.current = txt;
      setPhase("await_name");
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setMessages((p) => [...p, {
          from: "bot", id: Date.now(),
          expression: "curious",
          text: "Gracias por tu consulta 🙏\n\nPara conectarte con uno de nuestros asesores especializados necesito unos datos. ¿Cuál es tu nombre completo?",
        }]);
      }, 950);
    } else if (phase === "await_name") {
      setContactName(txt);
      setPhase("await_contact");
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setMessages((p) => [...p, {
          from: "bot", id: Date.now(),
          expression: "wink",
          text: `¡Mucho gusto, ${txt}! 😊\n\n¿Cuál es tu correo electrónico o número de WhatsApp para que nuestro equipo te contacte?`,
        }]);
      }, 900);
    } else if (phase === "await_contact") {
      savingContactRef.current = true;
      setSavingContact(true);
      setTyping(true);
      const pending = pendingContactRef.current?.contact === txt
        ? pendingContactRef.current
        : { contact: txt, requestId: crypto.randomUUID() };
      pendingContactRef.current = pending;
      try {
        const saved = await submitForm("contact", {
          requestId: pending.requestId,
          name: contactName,
          contact: txt,
          message: `Consulta desde el chatbot: ${inquiryRef.current}`,
        });
        pendingContactRef.current = null;
        setPhase("done");
        setTyping(false);
        setMessages((p) => [...p, {
          from: "bot", id: Date.now(),
          expression: "excited",
          text: `¡Perfecto, ${contactName}! ✅\n\nTu consulta quedó registrada con el código ${saved.reference}. Nuestro equipo podrá darle seguimiento.\n\nSi prefieres contactarnos ahora mismo:\n📧 medyxia.tecnosalud@gmail.com\n📱 +51 933 231 597 (WhatsApp)`,
        }]);
        setShowFaq(true);
        setPhase("idle");
      } catch (error) {
        setTyping(false);
        setInput(txt);
        setMessages((p) => [...p, {
          from: "bot", id: Date.now(), expression: "sad",
          text: error instanceof ApiError ? `${error.message} Tu consulta aún no fue registrada; vuelve a intentar.` : "No pudimos registrar tu consulta. Vuelve a intentar.",
        }]);
      } finally {
        savingContactRef.current = false;
        setSavingContact(false);
      }
    }
  };

  const placeholder =
    phase === "await_name" ? "Escribe tu nombre completo..." :
    phase === "await_contact" ? "Tu correo o WhatsApp..." :
    "Escribe tu consulta aquí...";

  return (
    <>
      {/* Chat window */}
      <div
        className={`fixed left-3 z-50 flex flex-col overflow-hidden transition-all duration-300 origin-bottom-left ${
          open ? "opacity-100 scale-100 translate-y-0 pointer-events-auto" : "opacity-0 scale-95 translate-y-5 pointer-events-none"
        }`}
        style={{
          width: "min(348px, calc(100vw - 24px))",
          bottom: 132,
          maxHeight: "min(560px, calc(100dvh - 148px))",
          borderRadius: 20,
          boxShadow: "0 24px 70px rgba(2,132,199,0.22), 0 8px 24px rgba(0,0,0,0.18)",
          border: "1px solid rgba(2,132,199,0.18)",
        }}
      >
        {/* Header */}
        <div className="shrink-0 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #061230 0%, #0369A1 100%)" }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 90% 40%, rgba(24,230,147,0.18) 0%, transparent 60%)" }} />
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(24,230,147,0.4), transparent)" }} />
          <div className="relative px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <MascotAvatar key={currentExpression} expression={currentExpression} className="w-11 h-11 rounded-xl" />
                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-[#0369A1] animate-pulse" />
              </div>
              <div>
                <p className="text-white text-sm font-bold leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Maya
                </p>
                <p className="text-white/60 text-[10px] leading-tight">Asistente virtual · Medyxia</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                  <p className="text-emerald-300 text-[10px] font-medium">En línea · Respuesta inmediata</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/40 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Messages area */}
        <div
          ref={messagesRef}
          className="min-h-0 flex-1 overflow-y-auto px-3 py-4 space-y-3"
          style={{ background: "#F4F6FF", maxHeight: 360 }}
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${msg.from === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.from === "bot" && (
                <MascotAvatar expression={msg.expression ?? "happy"} className="w-10 h-10 mb-0.5" />
              )}
              <div
                className="max-w-[82%] px-4 py-3 text-xs leading-relaxed whitespace-pre-line"
                style={
                  msg.from === "bot"
                    ? { background: "#fff", color: "#334155", borderRadius: "16px 16px 16px 4px", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", border: "1px solid #E0E7FF" }
                    : { background: "linear-gradient(135deg, #0284C7, #0369A1)", color: "#fff", borderRadius: "16px 16px 4px 16px", boxShadow: "0 2px 10px rgba(2,132,199,0.3)" }
                }
              >
                {msg.text}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {typing && (
            <div className="flex items-end gap-2 justify-start">
              <MascotAvatar expression="curious" className="w-10 h-10 mb-0.5" />
              <div
                className="px-4 py-3.5 flex gap-1.5 items-center"
                style={{ background: "#fff", borderRadius: "16px 16px 16px 4px", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", border: "1px solid #E0E7FF" }}
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-2 h-2 rounded-full animate-bounce"
                    style={{ background: "#0284C7", opacity: 0.6, animationDelay: `${i * 0.18}s`, animationDuration: "0.9s" }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* FAQ quick-replies */}
          {showFaq && !typing && (
            <div className="space-y-1.5 pt-2">
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider px-1 mb-2">Preguntas frecuentes</p>
              {FAQ_BOT.map((item) => (
                <button
                  key={item.q}
                  onClick={() => handleFaq(item)}
                  className="w-full text-left px-3.5 py-2.5 text-[11px] font-medium rounded-xl transition-all leading-tight flex items-center gap-2.5 group"
                  style={{ background: "#fff", color: "#334155", border: "1px solid #E0E7FF", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#EEF2FF"; (e.currentTarget as HTMLElement).style.borderColor = "#A5B4FC"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "#fff"; (e.currentTarget as HTMLElement).style.borderColor = "#E0E7FF"; }}
                >
                  <span className="w-1.5 h-1.5 rounded-full shrink-0 transition-colors group-hover:bg-indigo-500" style={{ background: "#0284C7" }} />
                  {item.q}
                </button>
              ))}
              <button
                onClick={onDemo}
                className="w-full text-left px-3.5 py-2.5 text-[11px] font-bold rounded-xl transition-all flex items-center gap-2 mt-2 hover:brightness-105 active:scale-[0.98]"
                style={{ background: "linear-gradient(135deg, #18E693, #0DBF77)", color: "#061230", boxShadow: "0 2px 12px rgba(24,230,147,0.35)" }}
              >
                <Sparkles size={12} />
                Solicitar una demo gratuita →
              </button>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input bar */}
        <div className="px-3 py-3 border-t shrink-0" style={{ background: "#fff", borderColor: "#E0E7FF" }}>
          {phase !== "idle" && (
            <p className="text-[10px] font-semibold text-indigo-500 mb-1.5 px-1">
              {phase === "await_name" ? "👤 Ingresa tu nombre" : phase === "await_contact" ? "📬 Ingresa tu contacto" : ""}
            </p>
          )}
          <div className="flex gap-2 items-center">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder={placeholder}
              className="chatbot-input flex-1 px-3.5 py-2.5 rounded-xl text-xs focus:outline-none transition-all border"
              style={{ background: "#F4F6FF", borderColor: "#C7D2FE", color: "#334155" }}
              onFocus={e => (e.target.style.borderColor = "#6366F1")}
              onBlur={e => (e.target.style.borderColor = "#C7D2FE")}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || typing || savingContact}
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all disabled:opacity-35 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
              style={{ background: "linear-gradient(135deg, #0284C7, #0369A1)", boxShadow: "0 2px 10px rgba(2,132,199,0.4)" }}
            >
              <Send size={14} className="text-white" />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-3 py-2 text-center shrink-0" style={{ background: "#fff", borderTop: "1px solid #F1F5FF" }}>
          <p className="text-[9px] text-slate-400">
            Powered by <span className="font-bold text-[#0284C7]">Medyxia</span> · <a href="/privacidad/" target="_blank" rel="noopener noreferrer" className="text-sky-700 underline underline-offset-2">Privacidad</a>
          </p>
        </div>
      </div>

      {/* Launcher button */}
      <button
        onClick={() => { if (!open) setHasSeenWelcome(true); setOpen((o) => !o); }}
        aria-label={open ? "Cerrar chat con Maya" : hasSeenWelcome ? "Abrir chat con Maya" : "Abrir chat con Maya, tienes un mensaje de bienvenida"}
        aria-expanded={open}
        className="mascot-launcher fixed bottom-4 left-4 z-50 group"
      >
        <span className="mascot-launcher-art relative block rounded-2xl">
          <MascotAvatar full className="mascot-launcher-image" />
          {!open && !hasSeenWelcome && <span aria-hidden="true" className="mascot-notification absolute top-1 right-0 flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold">1</span>}
          {open && <span className="mascot-close absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full flex items-center justify-center"><X size={13} /></span>}
        </span>
      </button>
    </>
  );
}

/* ─── Scroll progress bar ────────────────────────────────────── */

function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = document.getElementById("landing-root");
    if (!el) return;
    const onScroll = () => {
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[200] h-[3px] bg-transparent pointer-events-none">
      <div
        className="h-full transition-[width] duration-75 ease-out"
        style={{
          width: `${progress}%`,
          background: "linear-gradient(90deg, #0284C7 0%, #18E693 100%)",
          boxShadow: "0 0 8px rgba(2,132,199,0.6)",
        }}
      />
    </div>
  );
}

/* ─── Active section hook ────────────────────────────────────── */

const NAV_SECTIONS = ["hero", "módulos", "servicios", "impacto", "faq", "contacto"] as const;

function useActiveSection(): string {
  const [active, setActive] = useState<string>("hero");
  useEffect(() => {
    const root = document.getElementById("landing-root");
    if (!root) return;
    const check = () => {
      // Near bottom → always activate last nav section
      if (root.scrollTop + root.clientHeight >= root.scrollHeight - 80) {
        setActive("contacto");
        return;
      }
      const rootTop = root.getBoundingClientRect().top;
      const triggerY = rootTop + 80;
      let current = NAV_SECTIONS[0] as string;
      for (const id of NAV_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY + 10) current = id;
      }
      setActive(current);
    };
    root.addEventListener("scroll", check, { passive: true });
    check();
    return () => root.removeEventListener("scroll", check);
  }, []);
  return active;
}

/* ─── Scroll reveal wrapper ──────────────────────────────────── */

function RevealSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.getElementById("landing-root");
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { root, threshold: 0.07 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      data-visible={visible}
      className={`motion-reveal transition-[opacity,transform] duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ─── Back to top button ─────────────────────────────────────── */

function BackToTopButton() {
  const scrollToTop = () => {
    const options: ScrollToOptions = { top: 0, behavior: "smooth" };
    window.scrollTo(options);
    document.documentElement.scrollTo(options);
    document.body.scrollTo(options);
    document.getElementById("landing-root")?.scrollTo(options);
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Volver arriba"
      title="Volver arriba"
      className="mobile-back-to-top fixed bottom-[88px] right-5 z-50 w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110 active:scale-95 group"
      style={{ background: "linear-gradient(135deg, #0284C7, #0369A1)", boxShadow: "0 4px 16px rgba(2,132,199,0.4)" }}
    >
      <ChevronUp size={18} className="text-white group-hover:-translate-y-0.5 transition-transform duration-200" />
    </button>
  );
}

/* ─── WhatsApp button ────────────────────────────────────────── */

function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);
  const waLink = `https://wa.me/51933231597?text=${encodeURIComponent(
    "Hola, me interesa conocer más sobre los servicios de Medyxia. ¿Podrían brindarme información?"
  )}`;

  return (
    <div className="mobile-whatsapp fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      {/* Tooltip */}
      <div
        className={`transition-all duration-200 ${
          hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1 pointer-events-none"
        }`}
      >
        <div className="bg-[#0F172A] text-white text-xs font-semibold px-3.5 py-2 rounded-xl shadow-lg whitespace-nowrap flex items-center gap-2">
          <span className="w-2 h-2 bg-[#25D366] rounded-full" />
          Chatea con nosotros
        </div>
      </div>

      {/* Button */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Contactar por WhatsApp"
        className="relative group"
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-2xl bg-[#25D366] animate-ping opacity-25" />
        <span className="whatsapp-launcher-button relative w-14 h-14 bg-[#25D366] rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-green-500/50 group-hover:scale-110 transition-all duration-200">
          {/* Official WhatsApp logo SVG */}
          <svg viewBox="0 0 24 24" fill="white" width="27" height="27">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </span>
      </a>
    </div>
  );
}

/* ─── Libro de Reclamaciones ─────────────────────────────────── */

/* ─── Transformation comparison section ─────────────────────── */

const COMPARISONS = [
  { before: "Historias clínicas en papel y archivadores desordenados", after: "Historias clínicas digitales con acceso inmediato y seguro",    beforeIcon: FileText,    afterIcon: Database },
  { before: "Certificados escritos a mano propensos a errores",         after: "Certificados con firma electrónica válida legalmente",         beforeIcon: FileText,    afterIcon: Shield },
  { before: "Reportes en Excel que demoran días en consolidar",         after: "Reportes epidemiológicos generados en segundos",              beforeIcon: Clock,       afterIcon: Zap },
  { before: "Pérdida de resultados de exámenes auxiliares",            after: "Exámenes auxiliares integrados al expediente digital",        beforeIcon: Activity,    afterIcon: CheckCircle },
  { before: "Sin trazabilidad de quién firmó ni cuándo",               after: "Auditoría completa de firmas, fechas y modificaciones",      beforeIcon: Users,       afterIcon: Shield },
  { before: "Acceso limitado a información entre sedes",               after: "Acceso desde cualquier dispositivo, cualquier sede",         beforeIcon: Building2,   afterIcon: Database },
];

function TransformationSection() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % COMPARISONS.length), 2400);
    return () => clearInterval(t);
  }, []);

  const highlighted = hovered !== null ? hovered : active;

  return (
    <section id="características" className="py-28 px-6 bg-gradient-to-br from-[#060E21] via-[#0A1B3D] to-[#091428] overflow-hidden relative">
      {/* Ambient glows */}
      <div className="absolute top-20 left-1/4 w-80 h-80 bg-red-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />

      <div className="max-w-5xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest bg-white/8 text-white/60 border border-white/10 mb-6">
            <Zap size={10} />
            Transformación Digital
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Del caos al control
            <br />
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #18E693, #0284C7)" }}>
              en un solo sistema
            </span>
          </h2>
          <p className="text-slate-400 text-base">Sustituimos el papel y el Excel por un flujo digital completo</p>
        </div>

        {/* Column headers */}
        <div className="grid grid-cols-[1fr_56px_1fr] gap-3 mb-3 px-1">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center justify-center shrink-0">
              <X size={13} className="text-red-400" strokeWidth={2.5} />
            </div>
            <span className="text-red-400/80 font-bold text-xs uppercase tracking-widest">Antes de Medyxia</span>
          </div>
          <div />
          <div className="flex items-center gap-2.5 justify-end">
            <span className="text-emerald-400/80 font-bold text-xs uppercase tracking-widest">Con Medyxia</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Check size={13} className="text-emerald-400" strokeWidth={2.5} />
            </div>
          </div>
        </div>

        {/* Comparison rows */}
        <div className="space-y-2.5">
          {COMPARISONS.map((item, i) => {
            const isActive = highlighted === i;
            return (
              <div
                key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => setActive(i)}
                className="grid grid-cols-[1fr_56px_1fr] gap-3 cursor-pointer group"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Before */}
                <div
                  className="flex items-center gap-3 px-5 py-4 rounded-xl border transition-all duration-500"
                  style={{
                    background: isActive ? "rgba(239,68,68,0.12)" : "rgba(255,255,255,0.025)",
                    borderColor: isActive ? "rgba(239,68,68,0.25)" : "rgba(255,255,255,0.06)",
                    boxShadow: isActive ? "inset 0 0 30px rgba(239,68,68,0.06)" : "none",
                  }}
                >
                  <item.beforeIcon
                    size={15}
                    className="shrink-0 transition-colors duration-500"
                    style={{ color: isActive ? "#f87171" : "#334155" }}
                  />
                  <span
                    className={`text-sm leading-snug transition-all duration-500 ${
                      isActive
                        ? "text-red-300 line-through decoration-red-500/40"
                        : "text-slate-500 no-underline"
                    }`}
                  >
                    {item.before}
                  </span>
                </div>

                {/* Center arrow */}
                <div className="flex items-center justify-center">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500"
                    style={{
                      background: isActive
                        ? "linear-gradient(135deg, rgba(239,68,68,0.2), rgba(16,185,129,0.2))"
                        : "rgba(255,255,255,0.04)",
                      border: isActive ? "1px solid rgba(16,185,129,0.4)" : "1px solid rgba(255,255,255,0.08)",
                      boxShadow: isActive ? "0 0 16px rgba(16,185,129,0.25)" : "none",
                    }}
                  >
                    <ArrowRight
                      size={15}
                      style={{ color: isActive ? "#34d399" : "#1e293b" }}
                      className="transition-colors duration-500"
                    />
                  </div>
                </div>

                {/* After */}
                <div
                  className="flex items-center gap-3 px-5 py-4 rounded-xl border transition-all duration-500"
                  style={{
                    background: isActive ? "rgba(16,185,129,0.12)" : "rgba(255,255,255,0.025)",
                    borderColor: isActive ? "rgba(16,185,129,0.25)" : "rgba(255,255,255,0.06)",
                    boxShadow: isActive ? "inset 0 0 30px rgba(16,185,129,0.06), 0 0 20px rgba(16,185,129,0.08)" : "none",
                  }}
                >
                  <item.afterIcon
                    size={15}
                    className="shrink-0 transition-colors duration-500"
                    style={{ color: isActive ? "#34d399" : "#334155" }}
                  />
                  <span
                    className="text-sm leading-snug font-medium transition-all duration-500"
                    style={{ color: isActive ? "#6ee7b7" : "#475569" }}
                  >
                    {item.after}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {COMPARISONS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setActive(i); setHovered(null); }}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === active ? 20 : 8,
                height: 8,
                background: i === active ? "#18E693" : "rgba(255,255,255,0.15)",
              }}
            />
          ))}
        </div>

        {/* Bottom stat strip */}
        <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
          {[
            { icon: CheckCircle, val: "6 procesos", label: "completamente digitalizados", color: "#34d399" },
            { icon: Zap,          val: "100% digital", label: "desde el primer día",        color: "#60a5fa" },
            { icon: Shield,       val: "Cero papel",   label: "auditable y trazable",       color: "#a78bfa" },
          ].map(({ icon: Icon, val, label, color }) => (
            <div key={val} className="flex items-center gap-3 px-5 py-4 rounded-xl bg-white/[0.04] border border-white/8 hover:bg-white/[0.07] transition-colors">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                <Icon size={16} style={{ color }} />
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{val}</p>
                <p className="text-slate-500 text-[11px] leading-tight">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IconCloudServices() {
  return (
    <svg viewBox="0 0 60 60" fill="none" width="100%" height="100%">
      <path d="M43 34H20C14.477 34 10 29.523 10 24c0-5.523 4.477-10 10-10 .34 0 .678.017 1.012.05C22.92 10.26 27.198 8 32 8c7.18 0 13 5.82 13 13h.5C49.433 21 53 24.567 53 28.5S49.433 36 45.5 36H43" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M30 36v16M30 52l-5-5M30 52l5-5" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="48" cy="14" r="4" fill="#0284C7" fillOpacity="0.25" stroke="#0284C7" strokeWidth="1.5"/>
      <circle cx="13" cy="14" r="3" fill="#8B5CF6" fillOpacity="0.25" stroke="#8B5CF6" strokeWidth="1.5"/>
      <circle cx="44" cy="40" r="2.5" fill="#10B981" fillOpacity="0.4" stroke="#10B981" strokeWidth="1"/>
    </svg>
  );
}

function IconWebDesign() {
  return (
    <svg viewBox="0 0 60 60" fill="none" width="100%" height="100%">
      <rect x="5" y="9" width="50" height="36" rx="4" stroke="#4F46E5" strokeWidth="2.5"/>
      <line x1="5" y1="21" x2="55" y2="21" stroke="#4F46E5" strokeWidth="2"/>
      <circle cx="12" cy="15" r="2.5" fill="#EF4444"/>
      <circle cx="20" cy="15" r="2.5" fill="#F59E0B"/>
      <circle cx="28" cy="15" r="2.5" fill="#10B981"/>
      <path d="M21 32 L15 36.5 L21 41" stroke="#4F46E5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M39 32 L45 36.5 L39 41" stroke="#4F46E5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M34 28 L26 45" stroke="#4F46E5" strokeWidth="2.2" strokeLinecap="round"/>
      <line x1="15" y1="51" x2="45" y2="51" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round"/>
      <line x1="23" y1="45" x2="23" y2="51" stroke="#4F46E5" strokeWidth="2"/>
      <line x1="37" y1="45" x2="37" y2="51" stroke="#4F46E5" strokeWidth="2"/>
    </svg>
  );
}

/* ─── Impact section ─────────────────────────────────────────── */

const IMPACT_STATS = [
  {
    target: 50000, prefix: "+", suffix: "",
    fmt: (n: number) => `${Math.round(n / 1000)}k`,
    label: "Informes médicos emitidos", context: "y contando cada mes",
    color: "#8B5CF6", glow: "rgba(139,92,246,0.32)", bar: 88, icon: FileText,
  },
  {
    target: 300, prefix: "+", suffix: "h",
    fmt: (n: number) => String(n),
    label: "Horas ahorradas al mes", context: "por clínica en promedio",
    color: "#18E693", glow: "rgba(24,230,147,0.32)", bar: 72, icon: Clock,
  },
  {
    target: 50, prefix: "+", suffix: "",
    fmt: (n: number) => String(n),
    label: "Clínicas activas en Perú", context: "y en expansión",
    color: "#38BDF8", glow: "rgba(56,189,248,0.32)", bar: 58, icon: Building2,
  },
  {
    target: 98, prefix: "", suffix: "%",
    fmt: (n: number) => String(n),
    label: "Satisfacción de clientes", context: "tasa de retención 2025",
    color: "#F59E0B", glow: "rgba(245,158,11,0.32)", bar: 98, icon: Star,
  },
];

function CountUp({ target, started, fmt }: { target: number; started: boolean; fmt: (n: number) => string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    const duration = 2400;
    const t0 = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const elapsed = Math.min(now - t0, duration);
      const p = 1 - Math.pow(1 - elapsed / duration, 3);
      setCount(Math.round(target * p));
      if (elapsed < duration) raf = requestAnimationFrame(tick);
      else setCount(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target]);
  return <>{fmt(count)}</>;
}

function ImpactSection() {
  const ref = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="impacto"
      ref={ref}
      className="relative py-28 px-6 overflow-hidden"
      style={{ background: "#060E21", backgroundImage: "radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)", backgroundSize: "28px 28px" }}
    >
      {/* Ambient orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.13) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(56,189,248,0.12) 0%, transparent 70%)" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(24,230,147,0.06) 0%, transparent 70%)" }} />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#18E693] animate-pulse" />
            <span className="text-[#18E693] text-xs font-bold uppercase tracking-widest">Impacto Real en Números</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Cifras que hablan<br />
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #8B5CF6, #38BDF8, #18E693)" }}>
              por sí solas
            </span>
          </h2>
          <p className="text-slate-400 text-base max-w-lg mx-auto">
            Resultados medibles en clínicas que ya operan con Medyxia — actualizados en tiempo real.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {IMPACT_STATS.map(({ target, prefix, suffix, fmt, label, context, color, glow, bar, icon: Icon }, idx) => (
            <div
              key={label}
              className="group relative rounded-3xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-7 flex flex-col gap-5 overflow-hidden cursor-default transition-all duration-500 hover:border-white/20 hover:-translate-y-2"
              style={{ animationDelay: `${idx * 80}ms` }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = `0 24px 60px ${glow}`; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}
            >
              {/* Top accent gradient line */}
              <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                style={{ background: `${color}1A`, border: `1px solid ${color}40` }}
              >
                <Icon size={22} style={{ color }} />
              </div>

              {/* Animated number */}
              <div className="leading-none">
                <span
                  className="text-4xl sm:text-6xl font-extrabold tracking-tight"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color, filter: started ? `drop-shadow(0 0 20px ${color}60)` : "none", transition: "filter 0.5s ease" }}
                >
                  {prefix}
                  <CountUp target={target} started={started} fmt={fmt} />
                  {suffix}
                </span>
              </div>

              {/* Label */}
              <div>
                <p className="text-white font-bold text-base leading-snug">{label}</p>
                <p className="text-slate-500 text-sm mt-1">{context}</p>
              </div>

              {/* Progress bar */}
              <div className="mt-auto pt-1">
                <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.07)" }}>
                  <div
                    className="h-full rounded-full transition-all ease-out"
                    style={{
                      width: started ? `${bar}%` : "0%",
                      background: `linear-gradient(90deg, ${color}50, ${color})`,
                      transitionDuration: "2s",
                      transitionDelay: `${idx * 150 + 300}ms`,
                    }}
                  />
                </div>
                <div className="flex justify-between mt-1.5">
                  <span className="text-[10px] text-slate-600">0</span>
                  <span className="text-[10px] font-semibold" style={{ color: `${color}99` }}>{bar}%</span>
                </div>
              </div>

              {/* Bottom-right decorative glow */}
              <div
                className="absolute -bottom-10 -right-10 w-28 h-28 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-60 transition-opacity duration-500"
                style={{ background: color }}
              />
            </div>
          ))}
        </div>

        {/* Bottom trust strip */}
        <div className="mt-14 pt-10 border-t border-white/6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            {[
              { val: "Desde 48 h", label: "Configuración inicial", color: "#18E693" },
              { val: "5–10 días",  label: "Implementación completa", color: "#38BDF8" },
              { val: "24/7",       label: "Soporte disponible",      color: "#8B5CF6" },
            ].map(({ val, label, color }) => (
              <div key={label} className="group cursor-default">
                <p className="text-3xl font-extrabold mb-1.5 transition-transform duration-300 group-hover:scale-110" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color }}>{val}</p>
                <p className="text-slate-500 text-sm">{label}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
            La implementación completa incluye migración de historias clínicas y capacitación al personal. El tiempo varía según la complejidad de cada clínica.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials section ───────────────────────────────────── */

type Testimonial = {
  quote: string; name: string; role: string; clinic: string;
  avatar: string; accent: string; tag: string; stars: number; isUser?: boolean;
};

const INITIAL_TESTIMONIALS: Testimonial[] = [
  { quote: "Medyxia transformó por completo nuestra operación. Antes tardábamos 3 días en entregar los certificados a las empresas. Ahora lo hacemos el mismo día.", name: "Dr. Julio Ramírez Torres", role: "Director Médico", clinic: "Policlínico San Vicente · Cañete", avatar: "JR", accent: "#18E693", tag: "Certificados digitales", stars: 5 },
  { quote: "El módulo de empresas nos permite enviar los reportes epidemiológicos a Cerro Verde en minutos. Cumplimos con el MINSA sin ningún esfuerzo.", name: "Lic. Carmen Salcedo Neira", role: "Coordinadora de Salud Ocupacional", clinic: "ClínicaMed · Arequipa", avatar: "CS", accent: "#38BDF8", tag: "Reportes MINSA", stars: 5 },
  { quote: "La implementación fue en 2 días y la capacitación al personal tomó una mañana. Intuitivo, rápido y con soporte inmediato cuando lo necesitamos.", name: "Dr. Pedro Cuadros Vega", role: "Director Médico", clinic: "Centro Médico Ocupa Perú · Lima", avatar: "PC", accent: "#A78BFA", tag: "Implementación rápida", stars: 5 },
];

const ACCENT_PALETTE = ["#FB923C", "#34D399", "#60A5FA", "#F472B6", "#FBBF24", "#A78BFA"];

function TestimonialsSection() {
  const [items, setItems] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [page, setPage] = useState(0);
  const [fading, setFading] = useState(false);
  const [paused, setPaused] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [hoverStar, setHoverStar] = useState(0);
  const [formStars, setFormStars] = useState(5);
  const [formData, setFormData] = useState({ name: "", role: "", clinic: "", message: "" });
  const [justAdded, setJustAdded] = useState(false);
  const [testimonialError, setTestimonialError] = useState('');
  const [testimonialPending, setTestimonialPending] = useState(false);
  const [consent, setConsent] = useState(false);
  const testimonialSending = useRef(false);
  const testimonialRequest = useRef(crypto.randomUUID());
  useEffect(() => {
    let cancelled=false;
    fetch('/api/testimonials/').then(r=>r.ok?r.json():Promise.reject()).then(data=>{
      if(cancelled)return;
      const approved=data.items.map((item: {name:string;role:string;clinic:string;quote:string;stars:number},i:number)=>({...item,avatar:item.name.split(' ').map(w=>w[0]).join('').slice(0,2),accent:ACCENT_PALETTE[i%ACCENT_PALETTE.length],tag:'Opinión de cliente',isUser:true}));
      setItems([...INITIAL_TESTIMONIALS,...approved]);
    }).catch(()=>{});
    return ()=>{cancelled=true;};
  }, []);

  const perPage = 3;
  const totalPages = Math.ceil(items.length / perPage);

  const goTo = useCallback((next: number) => {
    setFading(true);
    setTimeout(() => { setPage(next); setFading(false); }, 220);
  }, []);

  useEffect(() => {
    if (paused || showForm) return;
    const t = setInterval(() => goTo((page + 1) % totalPages), 5000);
    return () => clearInterval(t);
  }, [paused, showForm, page, totalPages, goTo]);

  const visible = (() => {
    const start = page * perPage;
    const slice = items.slice(start, start + perPage);
    return slice;
  })();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!consent || testimonialSending.current) return;
    testimonialSending.current=true; setTestimonialPending(true);setTestimonialError('');
    try { await submitForm('testimonials', {...formData,stars:formStars,consent,requestId:testimonialRequest.current}); setJustAdded(true); }
    catch(error) { const err=error as ApiError;setTestimonialError([err.message,...Object.values(err.fields).flat()].join(' ')); }
    finally {testimonialSending.current=false;setTestimonialPending(false);}
  };

  return (
    <section
      id="testimonios"
      className="relative py-20 px-6 overflow-hidden"
      style={{ background: "linear-gradient(160deg, #050D1F 0%, #0C1A3A 50%, #0F172A 100%)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background glows */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(2,132,199,0.12) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(24,230,147,0.08) 0%, transparent 70%)" }} />
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "36px 36px" }} />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#18E693]/25 bg-[#18E693]/10 text-[#18E693] text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#18E693] animate-pulse" />
            Clientes que confían en Medyxia
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-4 leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Lo que dicen nuestros{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #18E693, #38BDF8)" }}>clientes</span>
          </h2>
          <p className="text-slate-400 text-base max-w-xl mx-auto leading-relaxed">
            Policlínicos y centros médicos en todo el Perú ya digitalizaron su operación con Medyxia.
          </p>
        </div>

        {/* Carousel */}
        <div
          className="transition-all duration-220"
          style={{ opacity: fading ? 0 : 1, transform: fading ? "translateY(8px)" : "translateY(0)" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {visible.map(({ quote, name, role, clinic, avatar, accent, tag, stars, isUser }) => (
              <div
                key={name + quote.slice(0, 20)}
                className="relative rounded-2xl p-6 flex flex-col gap-4 group cursor-default transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = `${accent}40`)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
              >
                <div className="absolute top-0 left-8 right-8 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />

                <div className="flex items-start justify-between">
                  <span className="text-5xl font-black leading-none select-none -mt-1" style={{ color: accent, opacity: 0.45, fontFamily: "Georgia, serif" }}>"</span>
                  <div className="flex items-center gap-1.5">
                    {isUser && (
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ color: "#18E693", background: "rgba(24,230,147,0.12)" }}>Nuevo</span>
                    )}
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full" style={{ color: accent, background: `${accent}18` }}>{tag}</span>
                  </div>
                </div>

                <div className="flex gap-0.5 -mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} className={i < stars ? "fill-amber-400 text-amber-400" : "fill-white/10 text-white/10"} />
                  ))}
                </div>

                <p className="text-slate-300 text-sm leading-relaxed flex-1">"{quote}"</p>

                <div className="h-px bg-white/8" />

                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-extrabold text-white" style={{ background: `linear-gradient(135deg, ${accent}55, ${accent}22)`, border: `1.5px solid ${accent}50` }}>
                      {avatar}
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#18E693] border-2 border-[#050D1F] flex items-center justify-center">
                      <Check size={6} className="text-[#050D1F]" strokeWidth={3.5} />
                    </div>
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold leading-tight">{name}</p>
                    <p className="text-slate-500 text-[11px] mt-0.5">{role}</p>
                    <p className="text-[11px] font-medium mt-0.5" style={{ color: accent }}>{clinic}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => goTo((page - 1 + totalPages) % totalPages)}
            className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 hover:border-white/35 hover:bg-white/10 transition-all"
          >
            <ChevronLeft size={16} className="text-white/60" />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="rounded-full transition-all duration-300"
                style={{ width: i === page ? 24 : 8, height: 8, background: i === page ? "#18E693" : "rgba(255,255,255,0.2)" }}
              />
            ))}
          </div>
          <button
            onClick={() => goTo((page + 1) % totalPages)}
            className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 hover:border-white/35 hover:bg-white/10 transition-all"
          >
            <ChevronRight size={16} className="text-white/60" />
          </button>
        </div>

        {/* Add comment button */}
        <div className="flex justify-center mt-6">
          <button
            onClick={() => { setShowForm(f => !f); setPaused(true); }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-105 active:scale-95"
            style={{
              background: showForm ? "rgba(255,255,255,0.08)" : "rgba(24,230,147,0.12)",
              border: `1px solid ${showForm ? "rgba(255,255,255,0.15)" : "rgba(24,230,147,0.35)"}`,
              color: showForm ? "rgba(255,255,255,0.6)" : "#18E693",
            }}
          >
            {showForm ? <X size={15} /> : <span className="text-lg leading-none">+</span>}
            {showForm ? "Cancelar" : "Añadir comentario"}
          </button>
        </div>

        {/* Add comment form */}
        {showForm && (
          <div
            className="mt-6 rounded-2xl p-7"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(24,230,147,0.2)" }}
          >
            {justAdded ? (
              <div role="status" className="p-6 text-center text-emerald-300"><CheckCircle className="mx-auto mb-3"/><p className="font-bold">Comentario guardado</p><p className="text-sm mt-2">Medyxia lo revisará antes de publicarlo.</p></div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">{testimonialError && <p role="alert" className="text-red-300 text-sm">{testimonialError}</p>}
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(24,230,147,0.15)" }}>
                    <MessageCircle size={15} className="text-[#18E693]" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Comparte tu experiencia con Medyxia</p>
                    <p className="text-slate-500 text-xs">Tu comentario se guardará para revisión antes de publicarse.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                  {[
                    { key: "name", label: "Nombre completo", placeholder: "Dr. Juan Pérez" },
                    { key: "role", label: "Cargo / Especialidad", placeholder: "Director Médico" },
                    { key: "clinic", label: "Clínica / Empresa", placeholder: "Policlínico San Vicente" },
                  ].map(({ key, label, placeholder }) => (
                    <div key={key}>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">{label} <span className="text-rose-400">*</span></label>
                      <input
                        type="text"
                        required
                        value={formData[key as keyof typeof formData]}
                        onChange={e => setFormData(f => ({ ...f, [key]: e.target.value }))}
                        placeholder={placeholder}
                        className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all placeholder:text-slate-600 text-white"
                        style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}
                        onFocus={e => { e.target.style.borderColor = "#18E693"; e.target.style.background = "rgba(255,255,255,0.09)"; }}
                        onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.12)"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
                      />
                    </div>
                  ))}
                </div>

                {/* Star rating */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Calificación <span className="text-rose-400">*</span></label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map(s => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setFormStars(s)}
                        onMouseEnter={() => setHoverStar(s)}
                        onMouseLeave={() => setHoverStar(0)}
                        className="transition-transform hover:scale-125 active:scale-110"
                      >
                        <Star
                          size={26}
                          className="transition-colors duration-150"
                          style={{
                            fill: s <= (hoverStar || formStars) ? "#FBBF24" : "transparent",
                            color: s <= (hoverStar || formStars) ? "#FBBF24" : "rgba(255,255,255,0.2)",
                          }}
                        />
                      </button>
                    ))}
                    <span className="hidden sm:inline text-slate-500 text-xs ml-1">
                      {["", "Malo", "Regular", "Bueno", "Muy bueno", "Excelente"][hoverStar || formStars]}
                    </span>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5">Tu comentario <span className="text-rose-400">*</span></label>
                  <textarea
                    required
                    rows={3}
                    value={formData.message}
                    onChange={e => setFormData(f => ({ ...f, message: e.target.value }))}
                    placeholder="Cuéntanos cómo Medyxia mejoró la operación de tu clínica..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all resize-none placeholder:text-slate-600 text-white"
                    style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}
                    onFocus={e => { e.target.style.borderColor = "#18E693"; e.target.style.background = "rgba(255,255,255,0.09)"; }}
                    onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.12)"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
                  />
                </div>

                <label className="flex gap-2 text-sm text-slate-300"><input type="checkbox" required checked={consent} onChange={e=>setConsent(e.target.checked)} />Autorizo la publicación de mi nombre y opinión después de su revisión.</label><a href="/privacidad/" target="_blank" rel="noopener noreferrer" className="text-xs text-sky-300 underline underline-offset-2 hover:text-sky-200">Leer la Política de privacidad</a><div className="flex items-center justify-between pt-1">
                  <p className="text-slate-600 text-[11px]">Se publicará después de la revisión de Medyxia.</p>
                  <button
                    type="submit" disabled={testimonialPending || !consent}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all hover:brightness-110 active:scale-[0.98]"
                    style={{ background: "linear-gradient(135deg, #18E693, #0DBF77)", color: "#061230", boxShadow: "0 4px 16px rgba(24,230,147,0.35)" }}
                  >
                    <Send size={13} />
                    Enviar para revisión
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Bottom trust strip */}
        <div className="mt-12 pt-8 border-t border-white/8 flex items-center justify-center gap-10 flex-wrap">
          {[
            { icon: Star,    val: "4.9 / 5", label: "Valoración promedio", color: "#F59E0B" },
            { icon: Users,   val: "+50",      label: "Clínicas activas",    color: "#38BDF8" },
            { icon: Award,   val: "98%",      label: "Tasa de retención",   color: "#18E693" },
          ].map(({ icon: Icon, val, label, color }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}18` }}>
                <Icon size={18} style={{ color }} />
              </div>
              <div>
                <p className="text-white text-lg font-extrabold leading-none" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{val}</p>
                <p className="text-slate-500 text-xs mt-0.5">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SplashScreen() {
  const splashLogo = "/assets/medyxia-splash-logo.png";
  return (
    <div className="medyxia-splash" role="status" aria-label="Cargando Medyxia">
      <div className="medyxia-splash-content" aria-hidden="true">
        <div className="medyxia-splash-logo">
          <img src={splashLogo} alt="" className="medyxia-splash-logo-image medyxia-splash-logo-gray" />
          <div className="medyxia-splash-logo-color">
            <img src={splashLogo} alt="" className="medyxia-splash-logo-image" />
          </div>
          <span className="medyxia-splash-wave" />
        </div>
        <div className="medyxia-splash-word" data-text="Medyxia">Medyxia</div>
      </div>
    </div>
  );
}

export default function Landing() {
  const [showDemo, setShowDemo] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [demoInterest, setDemoInterest] = useState("");
  const [planInterest, setPlanInterest] = useState("");
  const requestDemo = (interest: string) => { setDemoInterest(interest); setShowDemo(true); };
  const [showPlanes, setShowPlanes] = useState(false);
  const [showLibro, setShowLibro] = useState(false);
  const [contentSlug, setContentSlug] = useState<string | null>(null);
  const [showCookieNotice, setShowCookieNotice] = useState(() => {
    try { return window.localStorage.getItem("medyxia.cookie-notice.v1") !== "seen"; }
    catch { return true; }
  });
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const [splashRun, setSplashRun] = useState<number | null>(0);
  const splashTimer = useRef<number | null>(null);
  const activeSection = useActiveSection();

  useEffect(() => {
    splashTimer.current = window.setTimeout(() => {
      setSplashRun(null);
      splashTimer.current = null;
    }, 2400);
    return () => { if (splashTimer.current !== null) window.clearTimeout(splashTimer.current); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    const root = document.getElementById("landing-root");
    const footer = root?.querySelector("footer");
    if (!root || !footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterInView(entry.isIntersecting),
      { root, threshold: 0 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setShowDemo(true);
  };

  const scrollToSection = (href: string, smooth = true) => {
    const id = href.replace("#", "");
    const root = document.getElementById("landing-root");
    const target = document.getElementById(id);
    if (root && target) {
      const rootRect = root.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const top = root.scrollTop + (targetRect.top - rootRect.top) - 64;
      if (smooth) root.scrollTo({ top, behavior: "smooth" });
      else root.scrollTop = top;
    }
  };
  const dismissCookieNotice = () => {
    try { window.localStorage.setItem("medyxia.cookie-notice.v1", "seen"); } catch { /* El aviso puede reaparecer si el navegador bloquea el almacenamiento. */ }
    setShowCookieNotice(false);
  };

  const navigateWithSplash = (href: string) => {
    setMenuOpen(false);
    if (splashTimer.current !== null) window.clearTimeout(splashTimer.current);
    setSplashRun((run) => (run ?? 0) + 1);
    splashTimer.current = window.setTimeout(() => {
      if (href === "#planes") setShowPlanes(true);
      else scrollToSection(href, false);
      setSplashRun(null);
      splashTimer.current = null;
    }, 2400);
  };

  return (
    <>
      {splashRun !== null && <SplashScreen key={splashRun} />}
      {showDemo && <DemoModal initialEmail={email} initialMessage={planInterest ? `Me interesa consultar el ${planInterest}.` : demoInterest ? `Me interesa conocer: ${demoInterest}.` : ""} planInterest={planInterest} onClose={() => { setShowDemo(false); setDemoInterest(""); setPlanInterest(""); }} />}
      {showPlanes && <PlanesModal onClose={() => setShowPlanes(false)} onSelect={plan => { setShowPlanes(false); setDemoInterest(""); setPlanInterest(plan); setShowDemo(true); }} />}
      {contentSlug && <ContentModal slug={contentSlug} onClose={() => setContentSlug(null)} />}
      {showCookieNotice && splashRun === null && <aside aria-label="Aviso de cookies" className={`fixed bottom-4 left-1/2 z-[95] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 rounded-2xl border p-4 shadow-2xl backdrop-blur-xl sm:p-5 ${isDark ? "border-sky-500/30 bg-[#14243a]/95 text-white" : "border-sky-200 bg-white/95 text-slate-800"}`}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <div className="flex-1"><p className="font-bold text-sm">Cookies necesarias</p><p className={`mt-1 text-xs leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>Usamos cookies técnicas para la sesión y la seguridad de los formularios. Actualmente no utilizamos cookies de analítica ni publicidad.</p></div>
          <div className="flex shrink-0 items-center gap-3"><button type="button" onClick={() => setContentSlug("cookies")} className={`text-xs font-semibold underline underline-offset-2 ${isDark ? "text-sky-300" : "text-sky-700"}`}>Ver detalles</button><button type="button" onClick={dismissCookieNotice} className="rounded-xl bg-sky-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-800">Entendido</button></div>
        </div>
      </aside>}

      {/* Scroll progress bar */}
      <ScrollProgressBar />

      {/* Dark / Light mode toggle — fixed below header on right */}
      <button
        onClick={() => setIsDark(d => !d)}
        title={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
        aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
        className={`fixed top-[72px] right-4 z-[70] w-10 h-10 rounded-xl hidden md:flex items-center justify-center backdrop-blur-md border shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 ${
          isDark
            ? "bg-[#1A2744] border-white/15 text-amber-400 shadow-amber-400/10"
            : "bg-white/90 border-slate-200 text-slate-600 shadow-slate-200/80"
        }`}
      >
        {isDark
          ? <Sun size={16} strokeWidth={2.2} />
          : <Moon size={16} strokeWidth={2.2} />
        }
      </button>

      <div id="landing-root" className={`h-screen overflow-y-auto transition-colors duration-300 ${isDark ? "landing-dark" : "bg-white"} ${footerInView ? "footer-in-view" : ""}`}>
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white overflow-hidden flex items-center justify-center border border-slate-100 shadow-sm">
                <img src={imgLogo} alt="Medyxia" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-bold text-slate-900 text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Medyxia</span>
                <span className="hidden sm:inline text-slate-500 text-xs ml-1">Tecnología en Salud E.I.R.L.</span>
              </div>
            </div>
            {/* Desktop nav */}
            <nav className="hidden xl:flex items-center gap-5">
              {[
                { label: "Plataforma Médica", href: "#módulos" },
                { label: "Servicios TI",      href: "#servicios" },
                { label: "Impacto",            href: "#impacto" },
                { label: "Preguntas",          href: "#faq" },
                { label: "Contacto",           href: "#contacto" },
                { label: "Planes",             href: "#planes" },
              ].map(({ label, href }) => {
                const id = href.replace("#", "");
                const isActive = href === "#planes" ? showPlanes : activeSection === id;
                return (
                  <button
                    key={label}
                    onClick={() => navigateWithSplash(href)}
                    className={`relative text-sm font-medium whitespace-nowrap transition-colors duration-200 pb-0.5 ${
                      isActive
                        ? "text-[#0284C7]"
                        : isDark ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-[#0284C7]"
                    }`}
                  >
                    {label}
                    <span
                      className="absolute bottom-0 left-0 h-[2px] rounded-full bg-[#0284C7] transition-all duration-300"
                      style={{ width: isActive ? "100%" : "0%" }}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowDemo(true)}
                className="px-3 py-1.5 md:px-4 md:py-2 bg-[#0284C7] text-white text-xs md:text-sm font-semibold rounded-lg hover:bg-[#0369A1] transition-colors shadow-sm whitespace-nowrap"
              >
                <span className="hidden sm:inline">Solicita </span>Demo
              </button>
              {/* Hamburger — mobile only */}
              <button
                onClick={() => setMenuOpen(m => !m)}
                aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={menuOpen}
                className="xl:hidden w-9 h-9 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 active:bg-slate-200 transition-colors"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </header>

        {/* ── Mobile nav panel ───────────────────────────────── */}
        <div
          className={`fixed inset-x-0 top-16 z-40 xl:hidden transition-all duration-300 ${menuOpen ? "visible" : "invisible"}`}
          aria-hidden={!menuOpen}
        >
          {/* Backdrop */}
          <div
            className={`absolute inset-x-0 top-0 h-screen bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
            onClick={() => setMenuOpen(false)}
          />
          {/* Card */}
          <div className={`relative mx-3 mt-2 rounded-2xl overflow-hidden shadow-2xl border transition-all duration-300 ${menuOpen ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"} ${isDark ? "bg-[#1A2744] border-white/10" : "bg-white border-slate-100"}`}>
            {/* Brand stripe */}
            <div className="h-0.5 bg-gradient-to-r from-[#0284C7] via-[#18E693] to-[#0284C7]" />

            {/* Nav links */}
            <nav className="p-3" role="navigation">
              {([
                { label: "Plataforma Médica",  href: "#módulos",    icon: Stethoscope, bg: "bg-sky-50",     fg: "text-sky-600"     },
                { label: "Servicios TI",        href: "#servicios",  icon: Wrench,      bg: "bg-violet-50",  fg: "text-violet-600"  },
                { label: "Impacto",             href: "#impacto",    icon: Activity,    bg: "bg-amber-50",   fg: "text-amber-600"   },
                { label: "Preguntas",            href: "#faq",        icon: Users,       bg: "bg-emerald-50", fg: "text-emerald-600" },
                { label: "Contacto",            href: "#contacto",   icon: Mail,        bg: "bg-rose-50",    fg: "text-rose-600"    },
                { label: "Planes",              href: "#planes",     icon: Star,        bg: "bg-indigo-50",  fg: "text-indigo-600"  },
              ] as const).map(({ label, href, icon: Icon, bg, fg }) => (
                <button
                  key={label}
                  onClick={() => navigateWithSplash(href)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-colors ${isDark ? "hover:bg-white/5 active:bg-white/10" : "hover:bg-slate-50 active:bg-slate-100"}`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isDark ? "bg-white/10" : bg}`}>
                    <Icon size={15} className={isDark ? "text-white/70" : fg} />
                  </div>
                  <span className={`text-sm font-medium flex-1 ${isDark ? "text-slate-100" : "text-slate-700"}`}>{label}</span>
                  <ChevronRight size={14} className={isDark ? "text-slate-500" : "text-slate-300"} />
                </button>
              ))}
            </nav>

            <div className={`h-px mx-3 ${isDark ? "bg-white/8" : "bg-slate-100"}`} />

            {/* CTAs */}
            <div className="p-4 flex flex-col gap-2.5">
              <button
                onClick={() => { setShowDemo(true); setMenuOpen(false); }}
                className="w-full py-3 bg-[#0284C7] text-white text-sm font-bold rounded-xl hover:bg-[#0369A1] active:bg-[#025a8c] transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <Zap size={15} />
                Solicitar Demo Gratuita
              </button>
            </div>

            <div className={`h-px mx-3 ${isDark ? "bg-white/8" : "bg-slate-100"}`} />

            {/* Dark mode toggle */}
            <div className="px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {isDark ? <Moon size={13} className="text-amber-400" /> : <Sun size={13} className="text-slate-400" />}
                <span className={`text-xs font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  {isDark ? "Modo oscuro" : "Modo claro"}
                </span>
              </div>
              <button
                onClick={() => setIsDark(d => !d)}
                aria-label="Cambiar modo de color"
                className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${isDark ? "bg-[#0284C7]" : "bg-slate-200"}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-300 ${isDark ? "translate-x-[22px]" : "translate-x-0.5"}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Hero */}
        <section id="hero" className="pt-24 pb-14 md:pt-32 md:pb-20 px-4 sm:px-6 bg-gradient-to-b from-[#F0F9FF] via-white to-white">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="text-center md:text-left animate-[medyxia-enter_800ms_ease-out_both]">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-sky-100 text-sky-700 text-xs font-semibold rounded-full mb-5 border border-sky-200">
                <Zap size={11} />
                Sistema de Salud Ocupacional
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight mb-4 md:mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                El Software Integral<br />
                para Clínicas de<br />
                <span className="text-[#0284C7]">Medicina Ocupacional</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-7 max-w-md mx-auto md:mx-0">
                Medyxia ayuda a organizar las evaluaciones médicas ocupacionales, la documentación clínica y el seguimiento que necesitan los centros de salud y las empresas.
              </p>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mb-4">
                {submitted ? (
                  <div className="flex items-center gap-2 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-sm font-medium">
                    <CheckCircle size={16} />
                    ¡Listo! Te contactaremos pronto.
                  </div>
                ) : (
                  <>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-label="Correo corporativo" autoComplete="email" placeholder="Tu correo corporativo"
                      className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 transition-all bg-white shadow-sm min-w-0"
                      required
                    />
                    <button type="submit" className="px-5 py-3 bg-[#0284C7] text-white text-sm font-bold rounded-xl hover:bg-[#0369A1] transition-colors shadow-md flex items-center justify-center gap-2 shrink-0">
                      Solicitar una demo
                      <ArrowRight size={15} />
                    </button>
                  </>
                )}
              </form>
              <p className="text-xs text-slate-400 text-center md:text-left">Conoce la plataforma y encuentra una solución para tu clínica.</p>
            </div>

            {/* Captura real del sistema ocupacional */}
            <div className="hero-preview relative mx-auto w-full max-w-xl md:max-w-none animate-[medyxia-enter_1000ms_ease-out_both]">
              <div className="relative z-10 overflow-hidden rounded-3xl border border-sky-300/25 bg-[#122238] p-2.5 shadow-2xl shadow-sky-900/20 animate-[medyxia-float_7s_ease-in-out_infinite]">
                <div className="mb-2.5 flex items-center gap-1.5 px-2 pt-1">
                  <span className="h-2 w-2 rounded-full bg-rose-400" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-[10px] font-medium text-slate-300">Vista del sistema · indicadores ocupacionales</span>
                </div>
                <img src={occupationalDashboard} alt="Captura del sistema de salud ocupacional con indicadores de aptos, no aptos y observados" className="block w-full rounded-xl bg-white" fetchPriority="high" decoding="async" />
              </div>
              <div className="hero-social relative z-10 mx-auto mt-5 flex w-fit items-center gap-2.5 rounded-2xl px-3 py-2.5 sm:gap-3 sm:px-4">
                <span className="hero-social-label pr-1 text-xs font-semibold whitespace-nowrap">Medyxia en redes</span>
                <a href="https://www.facebook.com/profile.php?id=61594439784977" target="_blank" rel="noopener noreferrer" aria-label="Visitar Facebook de Medyxia" title="Facebook" className="hero-social-link hero-social-facebook flex h-11 w-11 items-center justify-center rounded-xl">
                  <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                </a>
                <a href="https://www.instagram.com/medyxiatecnologia" target="_blank" rel="noopener noreferrer" aria-label="Visitar Instagram de Medyxia" title="Instagram" className="hero-social-link hero-social-instagram flex h-11 w-11 items-center justify-center rounded-xl">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg>
                </a>
                <a href="https://www.linkedin.com/in/medyxia-tecnolog%C3%ADa-en-salud-6692003b9/" target="_blank" rel="noopener noreferrer" aria-label="Visitar LinkedIn de Medyxia" title="LinkedIn" className="hero-social-link hero-social-linkedin flex h-11 w-11 items-center justify-center rounded-xl">
                  <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                </a>
                <a href="https://www.tiktok.com/@medyxia.tecnosalud?_r=1&_t=ZS-99zLZzOaJqm" target="_blank" rel="noopener noreferrer" aria-label="Visitar TikTok de Medyxia" title="TikTok" className="hero-social-link hero-social-tiktok flex h-11 w-11 items-center justify-center rounded-xl">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" /></svg>
                </a>
              </div>
              <div className="absolute -bottom-5 -right-5 h-24 w-24 rounded-full bg-sky-300/35 blur-2xl" />
              <div className="absolute -top-5 -left-5 h-20 w-20 rounded-full bg-blue-300/35 blur-xl" />
            </div>
          </div>
        </section>

        {/* Carousel (main + mini clients) */}
        <RevealSection><Carousel onDemo={() => setShowDemo(true)} /></RevealSection>

        {/* Capturas del sistema ocupacional */}
        <RevealSection><PlatformCarousel /></RevealSection>

        {/* Problem / Solution */}
        <RevealSection><TransformationSection /></RevealSection>

        {/* Plataforma y módulos */}
        <RevealSection><ModulesSection onDemo={requestDemo} /></RevealSection>

        {/* Servicios TI */}
        <section id="servicios" className="bg-white border-t border-slate-100">
          {/* Section hero banner */}
          <div className="relative min-h-[360px] sm:min-h-[320px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZGlnaXRhbCUyMHRyYW5zZm9ybWF0aW9uJTIwdGVhbSUyMG9mZmljZXxlbnwxfHx8fDE3ODc4NTgyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Equipo tecnológico"
              loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1B3D]/95 via-[#0A1B3D]/80 to-[#0284C7]/60" />
            <div className="absolute inset-0 flex items-center px-6">
              <div className="max-w-6xl mx-auto w-full">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#18E693]/20 text-[#18E693] border border-[#18E693]/30 mb-4">
                  <Zap size={10} />
                  Portafolio Tecnológico Integral
                </span>
                <h2 className="text-3xl font-extrabold text-white mb-3 leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Soluciones Tecnológicas para<br />
                  <span className="text-[#18E693]">Cualquier Industria</span>
                </h2>
                <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
                  Impulsamos la transformación digital de empresas mediante desarrollo de software, infraestructura, cloud, ciberseguridad, automatización y consultoría TI — soluciones personalizadas que optimizan la productividad de tu organización.
                </p>
              </div>
            </div>
          </div>

          {/* Service cards grid */}
          <div id="servicios-grid" className="py-16 sm:py-24 px-5 sm:px-6" style={{ background: "#F1F5FB" }}>
            <RevealSection><div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
                {[
                  {
                    IconEl: GlyphsPolyLaptopCode,
                    title: "Desarrollo de Software",
                    topColor: "bg-violet-600",
                    glowColor: "group-hover:shadow-violet-200",
                    bgColor: "bg-violet-50",
                    dotColor: "bg-violet-500",
                    items: ["Sistemas web a medida", "Apps móviles Android e iOS", "Software ERP, CRM e inventarios", "Integración de plataformas y APIs"],
                    tags: ["React", "Node.js", "Flutter", "Python"],
                  },
                  {
                    IconEl: FlowbiteUserHeadsetSolid,
                    title: "Soporte Técnico",
                    topColor: "bg-orange-500",
                    glowColor: "group-hover:shadow-orange-200",
                    bgColor: "bg-orange-50",
                    dotColor: "bg-orange-500",
                    items: ["Mantenimiento de PCs y laptops", "Soporte remoto y presencial", "Diagnóstico y reparación de fallas", "Mantenimiento preventivo"],
                    tags: ["Windows", "Linux", "macOS", "Android"],
                  },
                  {
                    IconEl: StreamlineFlexCellularNetworkLteRemix,
                    title: "Redes y Telecomunicaciones",
                    topColor: "bg-sky-600",
                    glowColor: "group-hover:shadow-sky-200",
                    bgColor: "bg-sky-50",
                    dotColor: "bg-sky-500",
                    items: ["Instalación LAN y Wi-Fi corporativo", "Configuración de routers y switches", "Cableado estructurado", "VPN para trabajo remoto"],
                    tags: ["Cisco", "MikroTik", "Wi-Fi 6", "VPN"],
                  },
                  {
                    IconEl: CarbonIbmCloudSecurityComplianceCenter,
                    title: "Ciberseguridad",
                    topColor: "bg-red-600",
                    glowColor: "group-hover:shadow-red-200",
                    bgColor: "bg-red-50",
                    dotColor: "bg-red-500",
                    items: ["Gestión de usuarios y accesos", "Respaldo y recuperación de datos", "Antivirus corporativo", "Auditorías de seguridad TI"],
                    tags: ["ISO 27001", "SSL/TLS", "SIEM", "MFA"],
                  },
                ].map(({ IconEl, title, topColor, glowColor, bgColor, dotColor, items, tags }) => (
                  <div key={title} className="service-card group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    <div className={`h-1.5 ${topColor}`} />
                    <div className="p-6 flex-1 flex flex-col">
                      <div className={`w-16 h-16 mx-auto ${bgColor} rounded-2xl flex items-center justify-center mb-4 p-2.5 shadow-sm group-hover:scale-110 group-hover:shadow-lg ${glowColor} transition-all duration-300`}>
                        <IconEl />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mb-4 leading-snug text-left" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{title}</h3>
                      <ul className="space-y-1.5 flex-1">
                        {items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-slate-500 leading-relaxed">
                            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${dotColor} shrink-0`} />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <button onClick={() => requestDemo(title)} className="mt-6 mb-1 inline-flex items-center justify-between gap-3 text-sm font-bold text-sky-700 hover:text-sky-900 transition-colors text-left" aria-label={`Consultar ${title}`}>
                        Consultar servicio <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </button>
                      <div className="flex flex-wrap gap-1 mt-4 pt-4 border-t border-slate-50">
                        {tags.map((tag) => (
                          <span key={tag} className="px-2 py-1 rounded-md bg-slate-100 text-slate-500 text-xs font-medium">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  {
                    IconEl: IconCloudServices,
                    title: "Servicios en la Nube",
                    topColor: "bg-emerald-600",
                    glowColor: "group-hover:shadow-emerald-200",
                    bgColor: "bg-emerald-50",
                    dotColor: "bg-emerald-500",
                    items: ["Implementación AWS, Azure y GCP", "Migración de servidores a la nube", "Hosting de aplicaciones web", "Copias de seguridad automáticas"],
                    tags: ["AWS", "Azure", "Google Cloud", "Firebase"],
                  },
                  {
                    IconEl: IconWebDesign,
                    title: "Diseño Web y Presencia Digital",
                    topColor: "bg-indigo-600",
                    glowColor: "group-hover:shadow-indigo-200",
                    bgColor: "bg-indigo-50",
                    dotColor: "bg-indigo-500",
                    items: ["Páginas web corporativas", "Tiendas virtuales y e-commerce", "Correos corporativos", "Optimización SEO básica"],
                    tags: ["WordPress", "Shopify", "React", "SEO"],
                  },
                  {
                    IconEl: SelfhstItTools,
                    title: "Automatización Empresarial",
                    topColor: "bg-amber-500",
                    glowColor: "group-hover:shadow-amber-200",
                    bgColor: "bg-amber-50",
                    dotColor: "bg-amber-500",
                    items: ["Automatización de procesos internos", "Formularios digitales e integración", "Conexión con WhatsApp Business", "Generación automática de reportes"],
                    tags: ["WhatsApp", "Zapier", "Power BI", "API REST"],
                  },
                  {
                    IconEl: StreamlineFreehandColorJobSearchMagnifierBriefcase,
                    title: "Consultoría Tecnológica",
                    topColor: "bg-rose-600",
                    glowColor: "group-hover:shadow-rose-200",
                    bgColor: "bg-rose-50",
                    dotColor: "bg-rose-500",
                    items: ["Diagnóstico y auditoría TI", "Planes de transformación digital", "Modernización de infraestructura", "Capacitación al personal técnico"],
                    tags: ["ITIL", "Agile", "ISO 27001", "CMMI"],
                  },
                ].map(({ IconEl, title, topColor, glowColor, bgColor, dotColor, items, tags }) => (
                  <div key={title} className="service-card group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    <div className={`h-1.5 ${topColor}`} />
                    <div className="p-6 flex-1 flex flex-col">
                      <div className={`w-16 h-16 mx-auto ${bgColor} rounded-2xl flex items-center justify-center mb-4 p-2.5 shadow-sm group-hover:scale-110 group-hover:shadow-lg ${glowColor} transition-all duration-300`}>
                        <IconEl />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mb-4 leading-snug text-left" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{title}</h3>
                      <ul className="space-y-1.5 flex-1">
                        {items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-slate-500 leading-relaxed">
                            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${dotColor} shrink-0`} />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <button onClick={() => requestDemo(title)} className="mt-6 mb-1 inline-flex items-center justify-between gap-3 text-sm font-bold text-sky-700 hover:text-sky-900 transition-colors text-left" aria-label={`Consultar ${title}`}>
                        Consultar servicio <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </button>
                      <div className="flex flex-wrap gap-1 mt-4 pt-4 border-t border-slate-50">
                        {tags.map((tag) => (
                          <span key={tag} className="px-2 py-1 rounded-md bg-slate-100 text-slate-500 text-xs font-medium">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats strip */}
              <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                {[
                  { value: "+8", label: "Líneas de servicio TI", icon: Server },
                  { value: "24/7", label: "Soporte técnico disponible", icon: Wrench },
                  { value: "AWS · Azure · GCP", label: "Tecnologías cloud disponibles", icon: Cloud },
                  { value: "48h", label: "Tiempo de implementación", icon: Zap },
                ].map(({ value, label, icon: Icon }) => (
                  <div key={label} className="bg-[#0A1B3D] rounded-2xl p-5 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#18E693]/10 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-[#18E693]" />
                    </div>
                    <div>
                      <p className="text-white font-extrabold text-sm leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{value}</p>
                      <p className="text-slate-400 text-[10px] leading-tight mt-0.5">{label}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA banner */}
              <div className="mt-5 relative overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1667984390538-3dea7a3fe33d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxzZXJ2ZXIlMjBkYXRhY2VudGVyJTIwY2xvdWQlMjBpbmZyYXN0cnVjdHVyZSUyMGJsdWV8ZW58MXx8fHwxNzg3ODU4MjkyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Infraestructura tecnológica en la nube" loading="lazy" decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0284C7]/95 to-[#0A1B3D]/90" />
                <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 px-6 sm:px-8 py-8">
                  <div>
                    <p className="text-white font-extrabold text-base mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      ¿Necesitas una solución personalizada?
                    </p>
                    <p className="text-sky-200 text-xs max-w-md">
                      Nuestro equipo evalúa tu caso, propone la arquitectura tecnológica ideal y acompaña todo el proceso de implementación.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 shrink-0">
                    <button
                      onClick={() => setShowDemo(true)}
                      className="px-5 py-2.5 bg-[#18E693] text-[#0A1B3D] text-sm font-bold rounded-xl hover:bg-[#10c97a] transition-colors flex items-center gap-2 shadow-lg"
                    >
                      Consulta gratuita
                      <ArrowRight size={14} />
                    </button>
                    <a
                      href="mailto:medyxia.tecnosalud@gmail.com"
                      className="px-5 py-2.5 border border-white/30 text-white text-sm font-semibold rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2"
                    >
                      <Mail size={14} />
                      Escribir ahora
                    </a>
                  </div>
                </div>
              </div>
            </div></RevealSection>
          </div>
        </section>

        {/* Metrics */}
        {/* Valores Corporativos */}
        <section className="py-20 overflow-hidden" style={{ background: isDark ? "#0A1525" : "#F8FAFF" }}>
          <RevealSection>
            {/* Header */}
            <div className="text-center mb-12 px-6">
              <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5 ${isDark ? "bg-indigo-900/40 text-indigo-300 border border-indigo-700/40" : "bg-indigo-50 text-indigo-600 border border-indigo-100"}`}>
                <Award size={13} />
                Valores Corporativos
              </span>
              <h2
                className={`text-3xl sm:text-4xl font-extrabold mb-4 leading-tight ${isDark ? "text-white" : "text-[#0A1B3D]"}`}
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Lo que nos define como{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F6BF6] to-[#0284C7]">
                  organización
                </span>
              </h2>
              <p className={`text-base max-w-xl mx-auto ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                Principios que guían cada decisión, cada proyecto y cada relación con nuestros clientes.
              </p>
            </div>

            {/* Infinite marquee */}
            <div
              className="relative w-full"
              style={{
                maskImage: "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
              }}
            >
              <div
                className="flex gap-5 w-max"
                style={{ animation: "valoresScroll 52s linear infinite" }}
                onMouseEnter={(e) => (e.currentTarget.style.animationPlayState = "paused")}
                onMouseLeave={(e) => (e.currentTarget.style.animationPlayState = "running")}
              >
                {[...Array(2)].flatMap((_, copyIdx) => [
                  { icon: Zap,         num: "01", title: "Innovación",            image: valueInnovation,     desc: "Soluciones modernas y eficientes, adoptando siempre las últimas tecnologías disponibles.",          accent: "#818CF8" },
                  { icon: Shield,      num: "02", title: "Seguridad",             image: valueSecurity,       desc: "Protegemos información y sistemas con buenas prácticas de privacidad y gestión tecnológica.",      accent: "#34D399" },
                  { icon: CheckCircle, num: "03", title: "Compromiso",            image: valueCommitment,     desc: "Responsabilidad y dedicación en cada acuerdo, buscando siempre entregar soluciones de calidad.",  accent: "#38BDF8" },
                  { icon: Award,       num: "04", title: "Calidad",               image: valueQuality,        desc: "Productos confiables y funcionales orientados a las necesidades reales de cada cliente.",          accent: "#FBBF24" },
                  { icon: Heart,       num: "05", title: "Confianza",             image: valueTrust,          desc: "Relaciones comerciales transparentes y duraderas, basadas en honestidad y respeto mutuo.",        accent: "#F87171" },
                  { icon: Users,       num: "06", title: "Orientación al cliente",image: valueCustomer,       desc: "Escuchamos las necesidades de cada organización para ofrecer soluciones que generen valor real.", accent: "#A78BFA" },
                  { icon: Briefcase,   num: "07", title: "Trabajo en equipo",     image: valueTeamwork,       desc: "Colaboración, comunicación y participación activa para alcanzar siempre mejores resultados.",     accent: "#FB923C" },
                  { icon: Globe,       num: "08", title: "Transformación digital",image: valueTransformation, desc: "Uso estratégico de la tecnología para modernizar procesos y crecer de manera sostenible.",       accent: "#2DD4BF" },
                ].map(({ icon: Icon, num, title, image, desc, accent }, i) => (
                  <div
                    key={`${copyIdx}-${num}-${i}`}
                    aria-hidden={copyIdx === 1}
                    className="value-card group relative rounded-2xl cursor-default shrink-0 flex flex-col"
                    style={{ width: 310, borderColor: `${accent}aa`, ["--value-accent" as string]: accent }}
                  >
                    <div className="relative h-44 overflow-hidden shrink-0">
                      <img src={image} alt="" loading="lazy" decoding="async" className="value-card-image absolute inset-0 w-full h-full object-cover object-[72%_50%]" />
                      <div className="value-card-wash absolute inset-0" />
                      <span className="absolute z-10 top-4 right-4 text-xs font-bold tracking-widest" style={{ color: accent }}>{num}</span>
                      <div className="absolute z-10 inset-0 p-5 flex flex-col justify-between items-start">
                        <div
                          className="value-card-icon w-11 h-11 rounded-xl flex items-center justify-center"
                          style={{ background: `${accent}26`, border: `1px solid ${accent}66`, boxShadow: `0 5px 16px ${accent}22` }}
                        >
                          <Icon size={22} style={{ color: accent }} />
                        </div>
                        <h3 className="value-card-title text-lg font-extrabold leading-tight max-w-[78%]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                          {title}
                        </h3>
                      </div>
                    </div>
                    <div className="value-card-body flex-1 p-5">
                      <p className="value-card-description text-xs leading-relaxed">{desc}</p>
                    </div>
                  </div>
                )))}
              </div>
            </div>
          </RevealSection>
        </section>

        <RevealSection><ImpactSection /></RevealSection>

        {/* Testimonios */}
        <RevealSection><TestimonialsSection /></RevealSection>

        {/* FAQ */}
        <RevealSection><FaqSection /></RevealSection>

        {/* CTA */}
        <section className="relative py-28 px-6 overflow-hidden bg-[#050D1F]">
          {/* Animated glow blobs */}
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ background: "radial-gradient(circle, rgba(2,132,199,0.25) 0%, transparent 70%)", animationDuration: "4s" }} />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ background: "radial-gradient(circle, rgba(24,230,147,0.15) 0%, transparent 70%)", animationDuration: "5s", animationDelay: "1s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(2,132,199,0.08) 0%, transparent 70%)" }} />

          <div className="max-w-3xl mx-auto text-center relative">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#18E693]/10 border border-[#18E693]/20 text-[#18E693] text-xs font-bold uppercase tracking-widest mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#18E693] animate-pulse" />
              Más de 50 organizaciones ya confían en Medyxia
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-5 leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Transforma tu operación<br />
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #18E693 0%, #0284C7 50%, #18E693 100%)", backgroundSize: "200%", animation: "shimmer 3s linear infinite" }}>
                con tecnología que funciona
              </span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Sin complicaciones técnicas · Implementación en <strong className="text-white">48 horas</strong> · Soporte en español <strong className="text-white">24/7</strong>
            </p>

            {/* CTAs */}
            <div className="flex items-center justify-center gap-4 mb-12 flex-wrap">
              <button
                onClick={() => setShowDemo(true)}
                className="group relative px-8 py-4 bg-[#0284C7] text-white text-sm font-bold rounded-2xl transition-all duration-300 hover:scale-105 shadow-xl overflow-hidden"
                style={{ boxShadow: "0 0 30px rgba(2,132,199,0.4)" }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#0284C7] to-[#18E693] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-2.5">
                  <Zap size={16} />
                  Solicitar Demo Gratuita
                  <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </button>
              <a
                href="https://wa.me/51933231597"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 border border-white/20 bg-white/5 text-white text-sm font-semibold rounded-2xl hover:bg-white/10 hover:border-white/40 transition-all duration-300 flex items-center gap-2.5 backdrop-blur-sm"
              >
                <Phone size={15} className="text-[#18E693]" />
                Hablar con un especialista
              </a>
            </div>

            {/* Guarantees */}
            <div className="flex items-center justify-center gap-6 flex-wrap">
              {[
                { icon: Shield, text: "Protección de datos" },
                { icon: Zap,    text: "Setup en 48 horas" },
                { icon: Users,  text: "Equipo dedicado" },
                { icon: Award,  text: "Soporte incluido" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-slate-400 text-xs">
                  <Icon size={12} className="text-[#18E693]" />
                  {text}
                </div>
              ))}
            </div>

          </div>

          <div className="cta-feature-list" aria-label="Ventajas de Medyxia">
            {[
              { text: "Implementación en 48h", color: "#39DCAF", delay: "0s", duration: "5.8s" },
              { text: "Sin tarjeta de crédito", color: "#66C5FF", delay: "-1.4s", duration: "6.6s" },
              { text: "Soporte 24/7 en español", color: "#A5F37B", delay: "-2.1s", duration: "6.1s" },
              { text: "100% en la nube", color: "#67D9EA", delay: "-3s", duration: "7s" },
            ].map((feature, i) => (
              <div
                key={feature.text}
                className={`cta-feature-pill cta-feature-pill-${i + 1}`}
                style={{ borderColor: `${feature.color}66`, boxShadow: `0 0 20px ${feature.color}22, inset 0 0 15px ${feature.color}0D`, animationDelay: feature.delay, animationDuration: feature.duration }}
              >
                <CheckCircle size={16} className="shrink-0" style={{ color: feature.color }} />
                <span>{feature.text}</span>
              </div>
            ))}
          </div>

          {/* Shimmer keyframe */}
          <style>{`@keyframes shimmer { 0% { background-position: 0% 50% } 100% { background-position: 200% 50% } }`}</style>
        </section>

        {/* Libro de Reclamaciones modal */}
        {showLibro && <ComplaintModal onClose={() => setShowLibro(false)} />}

        {/* Chatbot */}
        <ChatBot onDemo={() => setShowDemo(true)} />

        {/* Back to top */}
        <BackToTopButton />

        {/* WhatsApp */}
        <WhatsAppButton />

        {/* Footer */}
        <footer className="landing-footer relative bg-[#060E21] overflow-hidden">
          {/* Top ambient glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-1 bg-gradient-to-r from-transparent via-[#0284C7]/60 to-transparent" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-24 rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(2,132,199,0.12) 0%, transparent 70%)" }} />

          {/* Quick contact bar */}
          <div id="contacto" className="border-b border-white/5">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 py-5 flex items-start sm:items-center justify-between gap-4 flex-wrap">
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6 sm:flex-wrap">
                <a href="mailto:medyxia.tecnosalud@gmail.com" className="flex items-center gap-2 text-slate-300 sm:text-slate-400 text-sm hover:text-white transition-colors duration-200 group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#0284C7]/20 group-hover:border-[#0284C7]/30 transition-all duration-200">
                    <Mail size={14} className="text-slate-400 group-hover:text-[#0284C7] transition-colors duration-200" />
                  </div>
                  medyxia.tecnosalud@gmail.com
                </a>
                <a href="tel:+51933231597" className="flex items-center gap-2 text-slate-300 sm:text-slate-400 text-sm hover:text-white transition-colors duration-200 group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#0284C7]/20 group-hover:border-[#0284C7]/30 transition-all duration-200">
                    <Phone size={14} className="text-slate-400 group-hover:text-[#0284C7] transition-colors duration-200" />
                  </div>
                  +51 933 231 597
                </a>
                <a
                  href="https://maps.google.com/?q=Av.+Mariscal+Benavides+138,+San+Vicente,+Cañete,+Perú"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-300 sm:text-slate-400 text-sm hover:text-white transition-colors duration-200 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#0284C7]/20 group-hover:border-[#0284C7]/30 transition-all duration-200">
                    <MapPin size={14} className="text-slate-400 group-hover:text-[#0284C7] transition-colors duration-200" />
                  </div>
                  Av. Mariscal Benavides 138, San Vicente - Cañete
                </a>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.65)]" aria-hidden="true" />
                Todos los sistemas operativos
              </span>
            </div>
          </div>

          {/* Main columns */}
          <div className="max-w-6xl mx-auto px-5 sm:px-6 py-10 sm:py-12">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-x-5 gap-y-10 md:gap-10 mb-10 sm:mb-12">
              {/* Brand column */}
              <div className="col-span-2 md:col-span-2">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-white overflow-hidden flex items-center justify-center border border-white/20 shadow-lg shrink-0">
                    <img src={imgLogo} alt="Medyxia" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <span className="text-white font-extrabold text-base leading-tight block" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Medyxia</span>
                    <span className="text-slate-400 text-[11px] leading-tight block">Tecnología en Salud E.I.R.L.</span>
                  </div>
                </div>
                <p className="text-slate-300 sm:text-slate-500 text-sm leading-relaxed mb-6">
                  Soluciones tecnológicas integrales para clínicas de medicina ocupacional: software, cloud, ciberseguridad y consultoría TI. Acompañamos a cada organización en su transformación digital.
                </p>

                {/* Social links */}
                <div className="flex items-center gap-2 mb-6">
                  {[
                    { label: "LinkedIn",  href: "https://www.linkedin.com/in/medyxia-tecnolog%C3%ADa-en-salud-6692003b9/", svg: <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg> },
                    { label: "Instagram", href: "https://www.instagram.com/medyxiatecnologia", svg: <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg> },
                    { label: "Facebook",  href: "https://www.facebook.com/profile.php?id=61594439784977", svg: <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg> },
                    { label: "YouTube",   href: null, svg: <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg> },
                    { label: "TikTok",    href: "https://www.tiktok.com/@medyxia.tecnosalud?_r=1&_t=ZS-99zLZzOaJqm", svg: <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" /></svg> },
                    { label: "X / Twitter", href: null, svg: <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg> },
                  ].map(({ label, href, svg }) => (
                    href ? (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="group relative w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/15 hover:border-white/30 transition-all duration-200">
                        <div className="text-slate-300 sm:text-slate-400 group-hover:text-white transition-colors duration-200">{svg}</div>
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 border border-white/10 rounded text-white text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">{label}</div>
                      </a>
                    ) : (
                      <div key={label} className="group relative w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center opacity-35 cursor-not-allowed">
                        <div className="text-slate-500">{svg}</div>
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 border border-white/10 rounded text-white text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">Próximamente</div>
                      </div>
                    )
                  ))}
                </div>

                {/* RUC */}
                <p className="text-slate-400 sm:text-slate-600 text-xs">RUC: 20611256489 · San Vicente, Cañete, Perú</p>
              </div>

              {/* Link columns */}
              {[
                {
                  title: "Plataforma",
                  icon: LayoutDashboard,
                  links: [
                    { label: "Dashboard Médico", href: "#módulos" },
                    { label: "Módulos Clínicos", href: "#módulos" },
                    { label: "Reportes e ISAT", href: "#módulos" },
                    { label: "Precios y Planes", href: "#planes" },
                    { label: "Integraciones", href: "#servicios" },
                  ],
                },
                {
                  title: "Empresa",
                  icon: Building2,
                  links: [
                    { label: "Acerca de Medyxia", href: "#características" },
                    { label: "Casos de Éxito", href: "#testimonios" },
                    { label: "Explora la plataforma", href: "#sistema-real" },
                    { label: "Blog técnico", href: "/contenido/blog" },
                    { label: "Trabaja con nosotros", href: "mailto:medyxia.tecnosalud@gmail.com?subject=Trabaja%20con%20Medyxia" },
                  ],
                },
                {
                  title: "Soporte",
                  icon: Shield,
                  links: [
                    { label: "Centro de Ayuda", href: "#faq" },
                    { label: "Documentación API", href: "/contenido/api" },
                    { label: "Política de Privacidad", href: "/privacidad/" },
                    { label: "Estado del sistema", href: "/contenido/estado" },
                    { label: "Contactar soporte", href: "mailto:medyxia.tecnosalud@gmail.com?subject=Soporte%20Medyxia" },
                  ],
                },
              ].map(({ title, icon: Icon, links }) => (
                <div key={title} className={title === "Soporte" ? "col-span-2 md:col-span-1" : "col-span-1"}>
                  <div className="flex items-center gap-2 mb-5">
                    <Icon size={13} className="text-[#0284C7]" />
                    <p className="text-white text-xs font-bold uppercase tracking-widest">{title}</p>
                  </div>
                  <div className={title === "Soporte" ? "grid grid-cols-2 gap-x-4 gap-y-3 md:block md:space-y-3" : "space-y-3"}>
                    {links.map(({ label, href }) => (
                      <a
                        key={label}
                        href={href}
                        onClick={event=>{if(href==='#planes'){event.preventDefault();setShowPlanes(true);}else if(href.startsWith('#')){event.preventDefault();scrollToSection(href);}else if(href.startsWith('/contenido/')){event.preventDefault();setContentSlug(href.split('/').pop()||null);}}}
                        className="group flex items-center gap-1.5 text-slate-300 sm:text-slate-500 text-sm leading-snug hover:text-white transition-all duration-200"
                      >
                        <ArrowRight size={10} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-[#0284C7] shrink-0" />
                        <span className="group-hover:translate-x-0.5 transition-transform duration-200">{label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/5 pt-7 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-slate-400 sm:text-slate-600 text-xs leading-relaxed">© 2026 Medyxia Tecnología en Salud E.I.R.L. · Todos los derechos reservados.</p>
              <div className="flex items-center gap-x-4 sm:gap-x-5 gap-y-3 flex-wrap">
                <a href="/privacidad/" className="text-slate-300 sm:text-slate-600 text-xs hover:text-white transition-colors">Privacidad</a>
                <a href="/terminos/" className="text-slate-300 sm:text-slate-600 text-xs hover:text-white transition-colors">Términos y condiciones</a>
                <a href="/cookies/" className="text-slate-300 sm:text-slate-600 text-xs hover:text-white transition-colors">Cookies</a>
                <a href="/privacidad/" className="text-slate-300 sm:text-slate-600 text-xs hover:text-white transition-colors">Protección de datos</a>
                {/* Libro de Reclamaciones badge */}
                <button
                  onClick={() => setShowLibro(true)}
                  className="group flex items-center gap-2 border border-red-800/40 bg-red-950/40 rounded-xl px-3.5 py-2 hover:bg-red-900/40 hover:border-red-700/50 transition-all duration-200"
                >
                  <div className="w-5 h-5 bg-[#C0392B] rounded flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200">
                    <BookOpen size={11} className="text-white" />
                  </div>
                  <span className="text-red-400 text-[11px] font-semibold group-hover:text-red-300 transition-colors whitespace-nowrap">
                    Libro de Reclamaciones
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500/60 animate-pulse" />
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

