import svgPaths from "./svg-onz8co8lon";
import imgBackgroundPattern from "./56d4baeeb00561f111b6fe8d368a4d66e67ad16e.png";
import imgMedicalVisualGraphic from "./44ced52bd6c0ca29b5f66ee067890fba165fda33.png";

function ChartNetwork() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="chart-network">
      <svg className="absolute block inset-0 size-full" fill="none" height="32" preserveAspectRatio="none" viewBox="0 0 32 32" width="32">
        <g id="chart-network">
          <path d={svgPaths.p2e3dcf80} id="Vector" stroke="#4F6BF6" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function LogoVector() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 size-[32px]" data-name="Logo Vector">
      <ChartNetwork />
    </div>
  );
}

function BrandLogo() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Brand Logo">
      <LogoVector />
      <p className="[word-break:break-word] font-['Numans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#0a1b3d] text-[22px] tracking-[-0.22px] whitespace-nowrap">MEDYXIA</p>
    </div>
  );
}

function NavMenu() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Inter:Medium',sans-serif] font-medium gap-[32px] items-center leading-[normal] not-italic relative shrink-0 text-[15px] whitespace-nowrap" data-name="Nav Menu">
      <p className="relative shrink-0 text-[#4f6bf6]">Inicio</p>
      <p className="relative shrink-0 text-[#475569]">Servicios</p>
      <p className="relative shrink-0 text-[#475569]">Clientes</p>
      <p className="relative shrink-0 text-[#475569]">SST</p>
    </div>
  );
}

function LoginButton() {
  return (
    <div className="content-stretch flex items-center px-[20px] py-[10px] relative rounded-[8px] shrink-0" data-name="Login Button">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#475569] text-[15px] whitespace-nowrap">Ingresar</p>
    </div>
  );
}

function PrimaryButton() {
  return (
    <div className="bg-[#18e693] content-stretch flex items-center px-[20px] py-[10px] relative rounded-[8px] shrink-0" data-name="Primary Button">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0a1b3d] text-[15px] whitespace-nowrap">Agendar Demo</p>
    </div>
  );
}

function NavCta() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Nav CTA">
      <LoginButton />
      <PrimaryButton />
    </div>
  );
}

function Header() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center justify-between px-[80px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none" />
      <BrandLogo />
      <NavMenu />
      <NavCta />
    </div>
  );
}

function BadgePromo() {
  return (
    <div className="bg-[#eef2ff] content-stretch flex items-start px-[12px] py-[6px] relative rounded-[100px] shrink-0" data-name="Badge Promo">
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#4f6bf6] text-[12px] whitespace-nowrap">NUEVA VERSIÓN 2026</p>
    </div>
  );
}

function Badges() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Badges">
      <BadgePromo />
    </div>
  );
}

function TextBlock() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 w-full" data-name="Text Block">
      <div className="font-['Numans:Regular',sans-serif] leading-[0] relative shrink-0 text-[#0a1b3d] text-[54px] w-full whitespace-pre-wrap">
        <p className="leading-[62px] mb-0">{`Software de salud `}</p>
        <p className="leading-[62px]">ocupacional integral</p>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[#475569] text-[18px] w-full">Medyxia simplifica la vigilancia epidemiológica, la administración del SG-SST y el control de ausentismo médico. Todo en una única plataforma en la nube diseñada para profesionales de la salud en Colombia.</p>
    </div>
  );
}

function CtaPrimary() {
  return (
    <div className="bg-[#18e693] content-stretch flex items-center px-[28px] py-[14px] relative rounded-[8px] shrink-0" data-name="CTA Primary">
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#0a1b3d] text-[16px] whitespace-nowrap">Prueba Gratis de 14 Días</p>
    </div>
  );
}

function CtaSecondary() {
  return (
    <div className="content-stretch flex items-center px-[28px] py-[14px] relative rounded-[8px] shrink-0" data-name="CTA Secondary">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#475569] text-[16px] whitespace-nowrap">Ver Video Demo</p>
    </div>
  );
}

function HeroCtaRow() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Hero CTA Row">
      <CtaPrimary />
      <CtaSecondary />
    </div>
  );
}

function HeroLeft() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[620px]" data-name="Hero Left">
      <Badges />
      <TextBlock />
      <HeroCtaRow />
    </div>
  );
}

function ImageWrapper() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[24px] shrink-0 size-[420px]" data-name="Image Wrapper">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="relative shrink-0 size-[420px]" data-name="Medical Visual Graphic">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMedicalVisualGraphic} />
        </div>
      </div>
      <div aria-hidden className="absolute border-4 border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function HeroRight() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[520px]" data-name="Hero Right">
      <ImageWrapper />
    </div>
  );
}

function HeroContent() {
  return (
    <div className="absolute content-stretch flex inset-0 items-center justify-between px-[80px]" data-name="Hero Content">
      <HeroLeft />
      <HeroRight />
    </div>
  );
}

function HeroSection() {
  return (
    <div className="bg-white h-[600px] overflow-clip relative shrink-0 w-full" data-name="Hero Section">
      <div className="absolute h-[600px] left-0 top-0 w-[1440px]" data-name="Background Pattern">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgBackgroundPattern} />
          <div className="absolute bg-[rgba(255,255,255,0.93)] inset-0" />
        </div>
      </div>
      <HeroContent />
    </div>
  );
}

function SubtitleTag() {
  return (
    <div className="bg-[#e6fbf4] content-stretch flex items-start px-[14px] py-[6px] relative rounded-[100px] shrink-0" data-name="Subtitle Tag">
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#0a1b3d] text-[13px] uppercase whitespace-nowrap">Nuestros Servicios</p>
    </div>
  );
}

function SectionHeader() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-name="Section Header">
      <SubtitleTag />
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] min-w-full not-italic relative shrink-0 text-[#0a1b3d] text-[36px] text-center w-[min-content]">Lo que ofrecemos para tu empresa</p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#475569] text-[17px] text-center w-[680px]">Contamos con herramientas especializadas y adaptadas al entorno normativo del Perú para una óptima gestión de seguridad y salud en el trabajo.</p>
    </div>
  );
}

function FileCheck() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="file-check">
      <svg className="absolute block inset-0 size-full" fill="none" height="28" preserveAspectRatio="none" viewBox="0 0 28 28" width="28">
        <g id="file-check">
          <path d={svgPaths.p363e8480} id="Vector" stroke="#4F6BF6" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconFrame() {
  return (
    <div className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[56px]" data-name="Icon Frame">
      <FileCheck />
    </div>
  );
}

function Content() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 w-full" data-name="Content">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#0a1b3d] text-[18px] w-full">Historias Clínicas Ocupacionales</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22px] relative shrink-0 text-[#475569] text-[14px] w-full">Registro digital seguro de la salud histórica de tus colaboradores.</p>
    </div>
  );
}

function ServiceCard() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[20px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Service Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <IconFrame />
      <Content />
    </div>
  );
}

function HeartPulse() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="heart-pulse">
      <svg className="absolute block inset-0 size-full" fill="none" height="28" preserveAspectRatio="none" viewBox="0 0 28 28" width="28">
        <g id="heart-pulse">
          <path d={svgPaths.p25fc980} id="Vector" stroke="#4F6BF6" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconFrame1() {
  return (
    <div className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[56px]" data-name="Icon Frame">
      <HeartPulse />
    </div>
  );
}

function Content1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 w-full" data-name="Content">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#0a1b3d] text-[18px] w-full">Exámenes Médicos Ocupacionales</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22px] relative shrink-0 text-[#475569] text-[14px] w-full">Programación y reportes de evaluaciones de ingreso, periódicas y de egreso.</p>
    </div>
  );
}

function ServiceCard1() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[20px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Service Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <IconFrame1 />
      <Content1 />
    </div>
  );
}

function ChartLine() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="chart-line">
      <svg className="absolute block inset-0 size-full" fill="none" height="28" preserveAspectRatio="none" viewBox="0 0 28 28" width="28">
        <g id="chart-line">
          <path d={svgPaths.p18e1c2c0} id="Vector" stroke="#4F6BF6" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconFrame2() {
  return (
    <div className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[56px]" data-name="Icon Frame">
      <ChartLine />
    </div>
  );
}

function Content2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 w-full" data-name="Content">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#0a1b3d] text-[18px] w-full">Vigilancia Epidemiológica</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22px] relative shrink-0 text-[#475569] text-[14px] w-full">Seguimiento y control de riesgos de salud colectiva en la organización.</p>
    </div>
  );
}

function ServiceCard2() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[20px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Service Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <IconFrame2 />
      <Content2 />
    </div>
  );
}

function FileCheckCorner() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="file-check-corner">
      <svg className="absolute block inset-0 size-full" fill="none" height="28" preserveAspectRatio="none" viewBox="0 0 28 28" width="28">
        <g id="file-check-corner">
          <path d={svgPaths.p2a8ee500} id="Vector" stroke="#4F6BF6" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconFrame3() {
  return (
    <div className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[56px]" data-name="Icon Frame">
      <FileCheckCorner />
    </div>
  );
}

function Content3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 w-full" data-name="Content">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#0a1b3d] text-[18px] w-full">Gestión de Incapacidades</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22px] relative shrink-0 text-[#475569] text-[14px] w-full">Control, trazabilidad y alertas de ausentismo médico.</p>
    </div>
  );
}

function ServiceCard3() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[20px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Service Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <IconFrame3 />
      <Content3 />
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-name="Row 1">
      <ServiceCard />
      <ServiceCard1 />
      <ServiceCard2 />
      <ServiceCard3 />
    </div>
  );
}

function FileCheck1() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="file-check">
      <svg className="absolute block inset-0 size-full" fill="none" height="28" preserveAspectRatio="none" viewBox="0 0 28 28" width="28">
        <g id="file-check">
          <path d={svgPaths.p363e8480} id="Vector" stroke="#4F6BF6" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconFrame4() {
  return (
    <div className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[56px]" data-name="Icon Frame">
      <FileCheck1 />
    </div>
  );
}

function Content4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 w-full" data-name="Content">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#0a1b3d] text-[18px] w-full">Profesiogramas</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22px] relative shrink-0 text-[#475569] text-[14px] w-full">Definición exacta de requisitos médicos según el perfil del cargo.</p>
    </div>
  );
}

function ServiceCard4() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[20px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Service Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <IconFrame4 />
      <Content4 />
    </div>
  );
}

function BookCheck() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="book-check">
      <svg className="absolute block inset-0 size-full" fill="none" height="28" preserveAspectRatio="none" viewBox="0 0 28 28" width="28">
        <g id="book-check">
          <path d={svgPaths.p7b9a900} id="Vector" stroke="#4F6BF6" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconFrame5() {
  return (
    <div className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[56px]" data-name="Icon Frame">
      <BookCheck />
    </div>
  );
}

function Content5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 w-full" data-name="Content">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#0a1b3d] text-[18px] w-full">Sistema de Gestión SST (SG-SST)</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22px] relative shrink-0 text-[#475569] text-[14px] w-full">Cumplimiento normativo integral bajo estándares colombianos vigentes.</p>
    </div>
  );
}

function ServiceCard5() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[20px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Service Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <IconFrame5 />
      <Content5 />
    </div>
  );
}

function Presentation() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="presentation">
      <svg className="absolute block inset-0 size-full" fill="none" height="28" preserveAspectRatio="none" viewBox="0 0 28 28" width="28">
        <g id="presentation">
          <path d={svgPaths.p1cbec2a0} id="Vector" stroke="#4F6BF6" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconFrame6() {
  return (
    <div className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[56px]" data-name="Icon Frame">
      <Presentation />
    </div>
  );
}

function Content6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 w-full" data-name="Content">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#0a1b3d] text-[18px] w-full">Capacitaciones en SST</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22px] relative shrink-0 text-[#475569] text-[14px] w-full">Gestión del plan de formación de brigadas y seguridad laboral.</p>
    </div>
  );
}

function ServiceCard6() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[20px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Service Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <IconFrame6 />
      <Content6 />
    </div>
  );
}

function ChartColumnStacked() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="chart-column-stacked">
      <svg className="absolute block inset-0 size-full" fill="none" height="28" preserveAspectRatio="none" viewBox="0 0 28 28" width="28">
        <g id="chart-column-stacked">
          <path d={svgPaths.p2972f280} id="Vector" stroke="#4F6BF6" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconFrame7() {
  return (
    <div className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[56px]" data-name="Icon Frame">
      <ChartColumnStacked />
    </div>
  );
}

function Content7() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 w-full" data-name="Content">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#0a1b3d] text-[18px] w-full">Indicadores y Reportes</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22px] relative shrink-0 text-[#475569] text-[14px] w-full">Dashboard dinámico en tiempo real para la toma de decisiones gerenciales.</p>
    </div>
  );
}

function ServiceCard7() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[20px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Service Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <IconFrame7 />
      <Content7 />
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-name="Row 2">
      <ServiceCard4 />
      <ServiceCard5 />
      <ServiceCard6 />
      <ServiceCard7 />
    </div>
  );
}

function ServicesGrid() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Services Grid">
      <Row />
      <Row1 />
    </div>
  );
}

function ServicesSection() {
  return (
    <div className="bg-[#f8fafc] content-stretch flex flex-col gap-[56px] items-start px-[80px] py-[96px] relative shrink-0 w-full" data-name="Services Section">
      <SectionHeader />
      <ServicesGrid />
    </div>
  );
}

function SubtitleTag1() {
  return (
    <div className="bg-[#e6fbf4] content-stretch flex items-start px-[14px] py-[6px] relative rounded-[100px] shrink-0" data-name="Subtitle Tag">
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#0a1b3d] text-[13px] uppercase whitespace-nowrap">Nuestros Clientes</p>
    </div>
  );
}

function SectionHeader1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-name="Section Header">
      <SubtitleTag1 />
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] min-w-full not-italic relative shrink-0 text-[#0a1b3d] text-[36px] text-center w-[min-content]">Empresas que confían en nosotros</p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#475569] text-[17px] text-center w-[680px]">Líderes en múltiples sectores productivos optimizan sus procesos de salud ocupacional de la mano de Medyxia.</p>
    </div>
  );
}

function BotonAnterior() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Boton Anterior">
      <svg className="absolute block inset-0 size-full" fill="none" height="48" preserveAspectRatio="none" viewBox="0 0 48 48" width="48">
        <g id="Boton Anterior">
          <rect fill="#4F6BF6" height="48" rx="24" width="48" />
          <path clipRule="evenodd" d={svgPaths.p1aab4680} fill="white" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Briefcase() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="briefcase">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="briefcase">
          <path d={svgPaths.pe01e900} id="Vector" stroke="#94A3B8" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function AvatarPlaceholder() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex items-center justify-center relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar Placeholder">
      <Briefcase />
    </div>
  );
}

function Badges1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-name="Badges">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#4f6bf6] text-[12px] uppercase">Industrial</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#94a3b8] text-[11px]">Cliente Verificado</p>
    </div>
  );
}

function LogoPlaceholder() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Logo Placeholder">
      <AvatarPlaceholder />
      <Badges1 />
    </div>
  );
}

function Details() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[normal] not-italic relative shrink-0 w-full" data-name="Details">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#0a1b3d] text-[16px] w-full">Grupo Empresarial Andino</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#475569] text-[13px] w-full">Operando con Medyxia SST de manera exitosa.</p>
    </div>
  );
}

function ClientCard() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[24px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Client Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <LogoPlaceholder />
      <Details />
    </div>
  );
}

function Briefcase1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="briefcase">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="briefcase">
          <path d={svgPaths.pe01e900} id="Vector" stroke="#94A3B8" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function AvatarPlaceholder1() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex items-center justify-center relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar Placeholder">
      <Briefcase1 />
    </div>
  );
}

function Badges2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-name="Badges">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#4f6bf6] text-[12px] uppercase">Salud</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#94a3b8] text-[11px]">Cliente Verificado</p>
    </div>
  );
}

function LogoPlaceholder1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Logo Placeholder">
      <AvatarPlaceholder1 />
      <Badges2 />
    </div>
  );
}

function Details1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[normal] not-italic relative shrink-0 w-full" data-name="Details">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#0a1b3d] text-[16px] w-full">Clínica del Trabajo SAS</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#475569] text-[13px] w-full">Operando con Medyxia SST de manera exitosa.</p>
    </div>
  );
}

function ClientCard1() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[24px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Client Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <LogoPlaceholder1 />
      <Details1 />
    </div>
  );
}

function Briefcase2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="briefcase">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="briefcase">
          <path d={svgPaths.pe01e900} id="Vector" stroke="#94A3B8" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function AvatarPlaceholder2() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex items-center justify-center relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar Placeholder">
      <Briefcase2 />
    </div>
  );
}

function Badges3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-name="Badges">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#4f6bf6] text-[12px] uppercase">Manufactura</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#94a3b8] text-[11px]">Cliente Verificado</p>
    </div>
  );
}

function LogoPlaceholder2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Logo Placeholder">
      <AvatarPlaceholder2 />
      <Badges3 />
    </div>
  );
}

function Details2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[normal] not-italic relative shrink-0 w-full" data-name="Details">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#0a1b3d] text-[16px] w-full">Industrias MetalCo</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#475569] text-[13px] w-full">Operando con Medyxia SST de manera exitosa.</p>
    </div>
  );
}

function ClientCard2() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[24px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Client Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <LogoPlaceholder2 />
      <Details2 />
    </div>
  );
}

function Briefcase3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="briefcase">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="briefcase">
          <path d={svgPaths.pe01e900} id="Vector" stroke="#94A3B8" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function AvatarPlaceholder3() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex items-center justify-center relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar Placeholder">
      <Briefcase3 />
    </div>
  );
}

function Badges4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-name="Badges">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#4f6bf6] text-[12px] uppercase">Minería</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#94a3b8] text-[11px]">Cliente Verificado</p>
    </div>
  );
}

function LogoPlaceholder3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Logo Placeholder">
      <AvatarPlaceholder3 />
      <Badges4 />
    </div>
  );
}

function Details3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[normal] not-italic relative shrink-0 w-full" data-name="Details">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#0a1b3d] text-[16px] w-full">Consorcio Minero del Pacífico</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#475569] text-[13px] w-full">Operando con Medyxia SST de manera exitosa.</p>
    </div>
  );
}

function ClientCard3() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[24px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Client Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <LogoPlaceholder3 />
      <Details3 />
    </div>
  );
}

function Briefcase4() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="briefcase">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="briefcase">
          <path d={svgPaths.pe01e900} id="Vector" stroke="#94A3B8" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function AvatarPlaceholder4() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex items-center justify-center relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar Placeholder">
      <Briefcase4 />
    </div>
  );
}

function Badges5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-name="Badges">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#4f6bf6] text-[12px] uppercase">Agro</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#94a3b8] text-[11px]">Cliente Verificado</p>
    </div>
  );
}

function LogoPlaceholder4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Logo Placeholder">
      <AvatarPlaceholder4 />
      <Badges5 />
    </div>
  );
}

function Details4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[normal] not-italic relative shrink-0 w-full" data-name="Details">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#0a1b3d] text-[16px] w-full">AgroVida Colombia</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#475569] text-[13px] w-full">Operando con Medyxia SST de manera exitosa.</p>
    </div>
  );
}

function ClientCard4() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[24px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Client Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <LogoPlaceholder4 />
      <Details4 />
    </div>
  );
}

function Briefcase5() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="briefcase">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="briefcase">
          <path d={svgPaths.pe01e900} id="Vector" stroke="#94A3B8" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function AvatarPlaceholder5() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex items-center justify-center relative rounded-[22px] shrink-0 size-[44px]" data-name="Avatar Placeholder">
      <Briefcase5 />
    </div>
  );
}

function Badges6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-name="Badges">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#4f6bf6] text-[12px] uppercase">Logística</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#94a3b8] text-[11px]">Cliente Verificado</p>
    </div>
  );
}

function LogoPlaceholder5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Logo Placeholder">
      <AvatarPlaceholder5 />
      <Badges6 />
    </div>
  );
}

function Details5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[normal] not-italic relative shrink-0 w-full" data-name="Details">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#0a1b3d] text-[16px] w-full">Transportes del Norte</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#475569] text-[13px] w-full">Operando con Medyxia SST de manera exitosa.</p>
    </div>
  );
}

function ClientCard5() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.04)] flex flex-[1_0_66px] flex-col gap-[24px] items-start min-w-px p-[32px] relative rounded-[16px]" data-name="Client Card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <LogoPlaceholder5 />
      <Details5 />
    </div>
  );
}

function CarouselTrack() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-start min-w-px relative" data-name="Carousel Track">
      <ClientCard />
      <ClientCard1 />
      <ClientCard2 />
      <ClientCard3 />
      <ClientCard4 />
      <ClientCard5 />
    </div>
  );
}

function BotonSiguiente() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Boton Siguiente">
      <svg className="absolute block inset-0 size-full" fill="none" height="48" preserveAspectRatio="none" viewBox="0 0 48 48" width="48">
        <g id="Boton Siguiente">
          <rect fill="#4F6BF6" height="48" rx="24" width="48" />
          <path clipRule="evenodd" d={svgPaths.p3762a580} fill="white" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function CarouselViewport() {
  return (
    <div className="content-stretch flex gap-[20px] h-[323px] items-center relative shrink-0 w-full" data-name="Carousel Viewport">
      <BotonAnterior />
      <CarouselTrack />
      <BotonSiguiente />
    </div>
  );
}

function CarouselIndicators() {
  return (
    <div className="h-[10px] relative shrink-0 w-[82px]" data-name="Carousel Indicators">
      <svg className="absolute block inset-0 size-full" fill="none" height="10" preserveAspectRatio="none" viewBox="0 0 82 10" width="82">
        <g id="Carousel Indicators">
          <circle cx="5" cy="5" fill="#4F6BF6" id="Ellipse" r="5" />
          <circle cx="23" cy="5" fill="#E2E8F0" id="Ellipse_2" r="5" />
          <circle cx="41" cy="5" fill="#E2E8F0" id="Ellipse_3" r="5" />
          <circle cx="59" cy="5" fill="#E2E8F0" id="Ellipse_4" r="5" />
          <circle cx="77" cy="5" fill="#E2E8F0" id="Ellipse_5" r="5" />
        </g>
      </svg>
    </div>
  );
}

function CarouselBlock() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] h-[283px] items-center relative shrink-0 w-full" data-name="Carousel Block">
      <CarouselViewport />
      <CarouselIndicators />
    </div>
  );
}

function ClientsSection() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[56px] items-start px-[80px] py-[96px] relative shrink-0 w-full" data-name="Clients Section">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none" />
      <SectionHeader1 />
      <CarouselBlock />
    </div>
  );
}

function ContentStack() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-center leading-[normal] not-italic relative shrink-0 text-center" data-name="Content Stack">
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold relative shrink-0 text-[32px] text-white whitespace-nowrap">Lleva la Salud Ocupacional al Siguiente Nivel</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#f1f5f9] text-[16px] w-[640px]">Únete a cientos de médicos de trabajo y especialistas SST que ya automatizan su gestión con Medyxia.</p>
    </div>
  );
}

function PrimaryCta() {
  return (
    <div className="bg-[#18e693] content-stretch flex items-center px-[32px] py-[16px] relative rounded-[8px] shrink-0" data-name="Primary CTA">
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#0a1b3d] text-[16px] whitespace-nowrap">Comenzar Ahora Gratis</p>
    </div>
  );
}

function SecondaryCta() {
  return (
    <div className="content-stretch flex items-center px-[32px] py-[16px] relative rounded-[8px] shrink-0" data-name="Secondary CTA">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Contactar un Consultor</p>
    </div>
  );
}

function CtaActions() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="CTA Actions">
      <PrimaryCta />
      <SecondaryCta />
    </div>
  );
}

function FinalCta() {
  return (
    <div className="bg-[#0a1b3d] content-stretch flex flex-col gap-[32px] items-center p-[80px] relative shrink-0 w-full" data-name="Final CTA">
      <ContentStack />
      <CtaActions />
    </div>
  );
}

function LeftCopyright() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap" data-name="Left Copyright">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold relative shrink-0 text-[#0a1b3d] text-[14px]">MEDYXIA SAS © 2026</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#475569] text-[13px]">Plataforma Certificada de Salud Ocupacional de acuerdo a Resolución 0312.</p>
    </div>
  );
}

function RightLinks() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[24px] items-start leading-[normal] not-italic relative shrink-0 text-[#475569] text-[13px] whitespace-nowrap" data-name="Right Links">
      <p className="relative shrink-0">Privacidad</p>
      <p className="relative shrink-0">Términos del Servicio</p>
      <p className="relative shrink-0">Soporte Técnico</p>
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-white content-stretch flex items-start justify-between px-[80px] py-[40px] relative shrink-0 w-full" data-name="Footer">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none" />
      <LeftCopyright />
      <RightLinks />
    </div>
  );
}

export default function MedyxiaServiciosClientes() {
  return (
    <div className="bg-[#f8fafc] content-stretch flex flex-col items-start relative size-full" data-name="medyxia-servicios-clientes">
      <Header />
      <HeroSection />
      <ServicesSection />
      <ClientsSection />
      <FinalCta />
      <Footer />
    </div>
  );
}