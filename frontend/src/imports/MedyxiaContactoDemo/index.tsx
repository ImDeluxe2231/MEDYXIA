import svgPaths from "./svg-ty06o00l3w";
import imgBackgroundPattern from "./56d4baeeb00561f111b6fe8d368a4d66e67ad16e.png";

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
    <div className="[word-break:break-word] content-stretch flex font-['Inter:Medium',sans-serif] font-medium gap-[32px] items-center leading-[normal] not-italic relative shrink-0 text-[#475569] text-[15px] whitespace-nowrap" data-name="Nav Menu">
      <p className="relative shrink-0">Inicio</p>
      <p className="relative shrink-0">Servicios</p>
      <p className="relative shrink-0">Clientes</p>
      <p className="relative shrink-0">SST</p>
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
      <div aria-hidden className="absolute border-[#e2e8f0] border-b border-solid inset-0 pointer-events-none" />
      <BrandLogo />
      <NavMenu />
      <NavCta />
    </div>
  );
}

function SubtitleTag() {
  return (
    <div className="bg-[#e6fbf4] content-stretch flex items-start px-[14px] py-[6px] relative rounded-[100px] shrink-0" data-name="Subtitle Tag">
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#0a1b3d] text-[13px] uppercase whitespace-nowrap">AGENDA UNA PRESENTACIÓN</p>
    </div>
  );
}

function HeroContent() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] inset-0 items-center justify-center px-[80px]" data-name="Hero Content">
      <SubtitleTag />
      <p className="[word-break:break-word] font-['Numans:Regular',sans-serif] leading-[56px] not-italic relative shrink-0 text-[#0a1b3d] text-[48px] text-center w-[800px]">Comienza a transformar la salud ocupacional de tu empresa</p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[28px] not-italic relative shrink-0 text-[#475569] text-[18px] text-center w-[720px]">Completa el formulario para solicitar una demostración personalizada con uno de nuestros asesores y descubre cómo automatizar tu gestión SST.</p>
    </div>
  );
}

function HeroSection() {
  return (
    <div className="bg-white h-[360px] overflow-clip relative shrink-0 w-full" data-name="Hero Section">
      <div className="absolute h-[360px] left-0 top-0 w-[1440px]" data-name="Background Pattern">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgBackgroundPattern} />
          <div className="absolute bg-[rgba(255,255,255,0.94)] inset-0" />
        </div>
      </div>
      <HeroContent />
    </div>
  );
}

function FormHeader() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start leading-[normal] not-italic relative shrink-0 w-full" data-name="form-header">
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold relative shrink-0 text-[#0a1b3d] text-[24px] w-full">Solicitar Demostración Comercial</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#475569] text-[14px] w-full">Campos marcados con asterisco (*) son requeridos para procesar su solicitud.</p>
    </div>
  );
}

function LabelContainer() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Inter:Semi_Bold',sans-serif] font-semibold gap-[4px] items-center leading-[normal] not-italic relative shrink-0 text-[14px] whitespace-nowrap" data-name="label-container">
      <p className="relative shrink-0 text-[#0a1b3d]">Nombre completo</p>
      <p className="relative shrink-0 text-[#ef4444]">*</p>
    </div>
  );
}

function InputWrapper() {
  return (
    <div className="bg-[#f8fafc] content-stretch flex items-center px-[16px] py-[14px] relative rounded-[8px] shrink-0 w-full" data-name="input-wrapper">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic overflow-hidden relative text-[#475569] text-[14px] text-ellipsis whitespace-nowrap">Ej. Juan Pérez</p>
    </div>
  );
}

function FormField() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="form-field">
      <LabelContainer />
      <InputWrapper />
    </div>
  );
}

function LabelContainer1() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Inter:Semi_Bold',sans-serif] font-semibold gap-[4px] items-center leading-[normal] not-italic relative shrink-0 text-[14px] whitespace-nowrap" data-name="label-container">
      <p className="relative shrink-0 text-[#0a1b3d]">Correo electrónico corporativo</p>
      <p className="relative shrink-0 text-[#ef4444]">*</p>
    </div>
  );
}

function InputWrapper1() {
  return (
    <div className="bg-[#f8fafc] content-stretch flex items-center px-[16px] py-[14px] relative rounded-[8px] shrink-0 w-full" data-name="input-wrapper">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic overflow-hidden relative text-[#475569] text-[14px] text-ellipsis whitespace-nowrap">juan.perez@empresa.com</p>
    </div>
  );
}

function FormField1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="form-field">
      <LabelContainer1 />
      <InputWrapper1 />
    </div>
  );
}

function LabelContainer2() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Inter:Semi_Bold',sans-serif] font-semibold gap-[4px] items-center leading-[normal] not-italic relative shrink-0 text-[14px] whitespace-nowrap" data-name="label-container">
      <p className="relative shrink-0 text-[#0a1b3d]">Empresa</p>
      <p className="relative shrink-0 text-[#ef4444]">*</p>
    </div>
  );
}

function InputWrapper2() {
  return (
    <div className="bg-[#f8fafc] content-stretch flex items-center px-[16px] py-[14px] relative rounded-[8px] shrink-0 w-full" data-name="input-wrapper">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic overflow-hidden relative text-[#475569] text-[14px] text-ellipsis whitespace-nowrap">Nombre de tu empresa</p>
    </div>
  );
}

function FormField2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative" data-name="form-field">
      <LabelContainer2 />
      <InputWrapper2 />
    </div>
  );
}

function LabelContainer3() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Inter:Semi_Bold',sans-serif] font-semibold gap-[4px] items-center leading-[normal] not-italic relative shrink-0 text-[14px] whitespace-nowrap" data-name="label-container">
      <p className="relative shrink-0 text-[#0a1b3d]">Número de colaboradores</p>
      <p className="relative shrink-0 text-[#ef4444]">*</p>
    </div>
  );
}

function InputWrapper3() {
  return (
    <div className="bg-[#f8fafc] content-stretch flex items-center px-[16px] py-[14px] relative rounded-[8px] shrink-0 w-full" data-name="input-wrapper">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic overflow-hidden relative text-[#475569] text-[14px] text-ellipsis whitespace-nowrap">Ej. 150</p>
    </div>
  );
}

function FormField3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative" data-name="form-field">
      <LabelContainer3 />
      <InputWrapper3 />
    </div>
  );
}

function RowFields() {
  return (
    <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full" data-name="row-fields">
      <FormField2 />
      <FormField3 />
    </div>
  );
}

function LabelContainer4() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Inter:Semi_Bold',sans-serif] font-semibold gap-[4px] items-center leading-[normal] not-italic relative shrink-0 text-[14px] whitespace-nowrap" data-name="label-container">
      <p className="relative shrink-0 text-[#0a1b3d]">Teléfono / Celular</p>
      <p className="relative shrink-0 text-[#ef4444]">*</p>
    </div>
  );
}

function InputWrapper4() {
  return (
    <div className="bg-[#f8fafc] content-stretch flex items-center px-[16px] py-[14px] relative rounded-[8px] shrink-0 w-full" data-name="input-wrapper">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic overflow-hidden relative text-[#475569] text-[14px] text-ellipsis whitespace-nowrap">+57 300 123 4567</p>
    </div>
  );
}

function FormField4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="form-field">
      <LabelContainer4 />
      <InputWrapper4 />
    </div>
  );
}

function LabelContainer5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="label-container">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0a1b3d] text-[14px] whitespace-nowrap">Mensaje o requerimiento especial</p>
    </div>
  );
}

function InputWrapper5() {
  return (
    <div className="bg-[#f8fafc] content-stretch flex h-[120px] items-start px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-full" data-name="input-wrapper">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#475569] text-[14px]">Cuéntanos brevemente sobre las necesidades de salud ocupacional de tu empresa...</p>
    </div>
  );
}

function FormField5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="form-field">
      <LabelContainer5 />
      <InputWrapper5 />
    </div>
  );
}

function FieldsGrid() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="fields-grid">
      <FormField />
      <FormField1 />
      <RowFields />
      <FormField4 />
      <FormField5 />
    </div>
  );
}

function Check() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" height="12" preserveAspectRatio="none" viewBox="0 0 12 12" width="12">
        <g id="check">
          <path d={svgPaths.p2a580400} id="Vector" stroke="#4F6BF6" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Checkbox() {
  return (
    <div className="bg-[#f8fafc] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[20px]" data-name="checkbox">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Check />
    </div>
  );
}

function ConsentRow() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="consent-row">
      <Checkbox />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#475569] text-[13px]">Acepto las Políticas de Tratamiento de Datos de Medyxia.</p>
    </div>
  );
}

function SubmitButton() {
  return (
    <div className="bg-[#18e693] content-stretch flex items-center justify-center py-[16px] relative rounded-[8px] shrink-0 w-full" data-name="Submit Button">
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#0a1b3d] text-[16px] whitespace-nowrap">Enviar Solicitud de Demo</p>
    </div>
  );
}

function FormCard() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_10px_15px_rgba(0,0,0,0.04)] flex flex-[1_0_98px] flex-col gap-[28px] items-start min-w-px p-[48px] relative rounded-[16px]" data-name="form-card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <FormHeader />
      <FieldsGrid />
      <ConsentRow />
      <SubmitButton />
    </div>
  );
}

function IconWrapperBenefitIcon() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="icon-wrapper-benefit-icon">
      <svg className="absolute block inset-0 size-full" fill="none" height="22" preserveAspectRatio="none" viewBox="0 0 22 22" width="22">
        <g clipPath="url(#clip0_0_17)" id="icon-wrapper-benefit-icon">
          <path d={svgPaths.p3106900} fill="#4F6BF6" id="icon" />
        </g>
        <defs>
          <clipPath id="clip0_0_17">
            <rect fill="white" height="22" width="22" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconBox() {
  return (
    <div className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[44px]" data-name="icon-box">
      <IconWrapperBenefitIcon />
    </div>
  );
}

function TextContent() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative" data-name="text-content">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#0a1b3d] text-[16px] w-full">100% Alineado a la Normativa</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#475569] text-[14px] w-full">Diseñado para dar cumplimiento estricto a la Resolución 0312 y estándares del Ministerio de Trabajo en Colombia.</p>
    </div>
  );
}

function BenefitCard() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start p-[20px] relative rounded-[12px] shrink-0 w-full" data-name="benefit-card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <IconBox />
      <TextContent />
    </div>
  );
}

function IconWrapperBenefitIcon1() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="icon-wrapper-benefit-icon">
      <svg className="absolute block inset-0 size-full" fill="none" height="22" preserveAspectRatio="none" viewBox="0 0 22 22" width="22">
        <g clipPath="url(#clip0_0_11)" id="icon-wrapper-benefit-icon">
          <path d={svgPaths.p34e34a00} fill="#4F6BF6" id="icon" />
        </g>
        <defs>
          <clipPath id="clip0_0_11">
            <rect fill="white" height="22" width="22" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconBox1() {
  return (
    <div className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[44px]" data-name="icon-box">
      <IconWrapperBenefitIcon1 />
    </div>
  );
}

function TextContent1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative" data-name="text-content">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#0a1b3d] text-[16px] w-full">Vigilancia en Tiempo Real</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#475569] text-[14px] w-full">Monitorea ausentismo, incapacidades e historias clínicas desde una consola en la nube centralizada.</p>
    </div>
  );
}

function BenefitCard1() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start p-[20px] relative rounded-[12px] shrink-0 w-full" data-name="benefit-card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <IconBox1 />
      <TextContent1 />
    </div>
  );
}

function IconWrapperBenefitIcon2() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="icon-wrapper-benefit-icon">
      <svg className="absolute block inset-0 size-full" fill="none" height="22" preserveAspectRatio="none" viewBox="0 0 22 22" width="22">
        <g clipPath="url(#clip0_0_9)" id="icon-wrapper-benefit-icon">
          <g id="icon" />
        </g>
        <defs>
          <clipPath id="clip0_0_9">
            <rect fill="white" height="22" width="22" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconBox2() {
  return (
    <div className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[44px]" data-name="icon-box">
      <IconWrapperBenefitIcon2 />
    </div>
  );
}

function TextContent2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative" data-name="text-content">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#0a1b3d] text-[16px] w-full">Soporte y Acompañamiento</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#475569] text-[14px] w-full">Nuestros consultores expertos te apoyarán en toda la migración e implementación de tu sistema.</p>
    </div>
  );
}

function BenefitCard2() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start p-[20px] relative rounded-[12px] shrink-0 w-full" data-name="benefit-card">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <IconBox2 />
      <TextContent2 />
    </div>
  );
}

function BenefitsSection() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="benefits-section">
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[#0a1b3d] text-[20px] w-full">¿Por qué elegir Medyxia?</p>
      <BenefitCard />
      <BenefitCard1 />
      <BenefitCard2 />
    </div>
  );
}

function Mail() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mail">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="mail">
          <path d={svgPaths.p32e4b800} id="Vector" stroke="#18E693" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconWrapperMail() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[20px]" data-name="icon-wrapper-mail">
      <Mail />
    </div>
  );
}

function InfoRow() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="info-row">
      <IconWrapperMail />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#f8fafc] text-[14px]">medyxia.tecnosalud@gmail.com</p>
    </div>
  );
}

function Phone() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="phone">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g clipPath="url(#clip0_0_4)" id="phone">
          <path d={svgPaths.p11ad8000} id="Vector" stroke="#18E693" strokeLinecap="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_0_4">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconWrapperPhone() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[20px]" data-name="icon-wrapper-phone">
      <Phone />
    </div>
  );
}

function InfoRow1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="info-row">
      <IconWrapperPhone />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#f8fafc] text-[14px]">+57 (601) 456-7890</p>
    </div>
  );
}

function MapPin() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="map-pin">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="map-pin">
          <path d={svgPaths.p337915b0} id="Vector" stroke="#18E693" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconWrapperMapPin() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[20px]" data-name="icon-wrapper-map-pin">
      <MapPin />
    </div>
  );
}

function InfoRow2() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="info-row">
      <IconWrapperMapPin />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[20px] min-w-px not-italic relative text-[#f8fafc] text-[14px]">Calle 93B #12-45, Oficina 401, Bogotá D.C., Colombia</p>
    </div>
  );
}

function Channels() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="channels">
      <InfoRow />
      <InfoRow1 />
      <InfoRow2 />
    </div>
  );
}

function HoursBlock() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[normal] not-italic relative shrink-0 w-full" data-name="hours-block">
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#18e693] text-[13px] w-full">HORARIOS DE ATENCIÓN</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#f8fafc] text-[14px] w-full">Lunes a Viernes: 8:00 AM - 6:00 PM</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#f8fafc] text-[14px] w-full">Sábados: 9:00 AM - 1:00 PM</p>
    </div>
  );
}

function InfoDetailsCard() {
  return (
    <div className="bg-[#0a1b3d] content-stretch flex flex-col gap-[24px] items-start p-[32px] relative rounded-[16px] shrink-0 w-full" data-name="info-details-card">
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[18px] text-white w-full">Canales de Contacto Directo</p>
      <Channels />
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 436 1" width="436">
            <line id="Line" stroke="#1E2E5D" x2="436" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <HoursBlock />
    </div>
  );
}

function DetailsAndBenefits() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-[500px]" data-name="details-and-benefits">
      <BenefitsSection />
      <InfoDetailsCard />
    </div>
  );
}

function FormDetailsSplit() {
  return (
    <div className="content-stretch flex gap-[48px] items-start px-[80px] py-[64px] relative shrink-0 w-full" data-name="form-details-split">
      <FormCard />
      <DetailsAndBenefits />
    </div>
  );
}

function FaqTag() {
  return (
    <div className="bg-[#eef2ff] content-stretch flex items-start px-[14px] py-[6px] relative rounded-[100px] shrink-0" data-name="faq-tag">
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#4f6bf6] text-[13px] uppercase whitespace-nowrap">PREGUNTAS FRECUENTES</p>
    </div>
  );
}

function FaqHeader() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-name="faq-header">
      <FaqTag />
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[#0a1b3d] text-[32px] whitespace-nowrap">Preguntas comunes sobre Medyxia</p>
    </div>
  );
}

function ChevronDown() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="chevron-down">
      <svg className="absolute block inset-0 size-full" fill="none" height="18" preserveAspectRatio="none" viewBox="0 0 18 18" width="18">
        <g id="chevron-down">
          <path d="M4.5 6.75L9 11.25L13.5 6.75" id="Vector" stroke="#475569" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconWrapperChevronDown() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="icon-wrapper-chevron-down">
      <ChevronDown />
    </div>
  );
}

function QuestionRow() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="question-row">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[normal] min-w-px not-italic relative text-[#0a1b3d] text-[16px]">¿Cuánto tiempo toma la implementación del software en la empresa?</p>
      <IconWrapperChevronDown />
    </div>
  );
}

function FaqItem() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[24px] relative rounded-[12px] shrink-0 w-full" data-name="faq-item">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <QuestionRow />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22px] not-italic relative shrink-0 text-[#475569] text-[14px] w-full">La configuración inicial y carga de profesiogramas suele tomar entre 5 a 10 días hábiles. Nuestro equipo técnico los asiste en todo el proceso de importación de historias clínicas previas de forma segura.</p>
    </div>
  );
}

function ChevronDown1() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="chevron-down">
      <svg className="absolute block inset-0 size-full" fill="none" height="18" preserveAspectRatio="none" viewBox="0 0 18 18" width="18">
        <g id="chevron-down">
          <path d="M4.5 6.75L9 11.25L13.5 6.75" id="Vector" stroke="#475569" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconWrapperChevronDown1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="icon-wrapper-chevron-down">
      <ChevronDown1 />
    </div>
  );
}

function QuestionRow1() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="question-row">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[normal] min-w-px not-italic relative text-[#0a1b3d] text-[16px]">¿Cumple Medyxia con los requerimientos de la Resolución 0312 de Colombia?</p>
      <IconWrapperChevronDown1 />
    </div>
  );
}

function FaqItem1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[24px] relative rounded-[12px] shrink-0 w-full" data-name="faq-item">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <QuestionRow1 />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22px] not-italic relative shrink-0 text-[#475569] text-[14px] w-full">Sí, Medyxia está completamente adaptado y parametrizado de acuerdo a los Estándares Mínimos establecidos por la Resolución 0312 de 2019, permitiéndoles generar autoevaluaciones, planes de mejora e indicadores requeridos.</p>
    </div>
  );
}

function ChevronDown2() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="chevron-down">
      <svg className="absolute block inset-0 size-full" fill="none" height="18" preserveAspectRatio="none" viewBox="0 0 18 18" width="18">
        <g id="chevron-down">
          <path d="M4.5 6.75L9 11.25L13.5 6.75" id="Vector" stroke="#475569" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconWrapperChevronDown2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="icon-wrapper-chevron-down">
      <ChevronDown2 />
    </div>
  );
}

function QuestionRow2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="question-row">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[normal] min-w-px not-italic relative text-[#0a1b3d] text-[16px]">¿Los datos de las historias clínicas están seguros y protegidos?</p>
      <IconWrapperChevronDown2 />
    </div>
  );
}

function FaqItem2() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[24px] relative rounded-[12px] shrink-0 w-full" data-name="faq-item">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <QuestionRow2 />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22px] not-italic relative shrink-0 text-[#475569] text-[14px] w-full">Absolutamente. Cumplimos estrictamente con la Ley de Habeas Data en Colombia y ciframos la información médica sensible de extremo a extremo. El acceso está restringido únicamente a personal médico autorizado según normativas legales.</p>
    </div>
  );
}

function ChevronDown3() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="chevron-down">
      <svg className="absolute block inset-0 size-full" fill="none" height="18" preserveAspectRatio="none" viewBox="0 0 18 18" width="18">
        <g id="chevron-down">
          <path d="M4.5 6.75L9 11.25L13.5 6.75" id="Vector" stroke="#475569" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconWrapperChevronDown3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[18px]" data-name="icon-wrapper-chevron-down">
      <ChevronDown3 />
    </div>
  );
}

function QuestionRow3() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="question-row">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[normal] min-w-px not-italic relative text-[#0a1b3d] text-[16px]">¿Ofrecen planes para médicos ocupacionales independientes?</p>
      <IconWrapperChevronDown3 />
    </div>
  );
}

function FaqItem3() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[24px] relative rounded-[12px] shrink-0 w-full" data-name="faq-item">
      <div aria-hidden className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <QuestionRow3 />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22px] not-italic relative shrink-0 text-[#475569] text-[14px] w-full">Sí, disponemos de licencias flexibles tanto para profesionales independientes de la salud del trabajo que prestan servicios a terceros, como para grandes corporativos.</p>
    </div>
  );
}

function FaqGrid() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[1000px] relative shrink-0 w-full" data-name="faq-grid">
      <FaqItem />
      <FaqItem1 />
      <FaqItem2 />
      <FaqItem3 />
    </div>
  );
}

function FaqSection() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[40px] items-start p-[80px] relative shrink-0 w-full" data-name="faq-section">
      <div aria-hidden className="absolute border-[#e2e8f0] border-b border-solid border-t inset-0 pointer-events-none" />
      <FaqHeader />
      <FaqGrid />
    </div>
  );
}

function LeftCopyright() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start leading-[normal] not-italic relative shrink-0" data-name="Left Copyright">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold relative shrink-0 text-[#0a1b3d] text-[14px] whitespace-nowrap">MEDYXIA SAS © 2026</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#475569] text-[13px] w-[600px]">Plataforma Certificada de Salud Ocupacional de acuerdo a Resolución 0312.</p>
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
      <div aria-hidden className="absolute border-[#e2e8f0] border-solid border-t inset-0 pointer-events-none" />
      <LeftCopyright />
      <RightLinks />
    </div>
  );
}

export default function MedyxiaContactoDemo() {
  return (
    <div className="bg-[#f8fafc] content-stretch flex flex-col items-start relative size-full" data-name="medyxia-contacto-demo">
      <Header />
      <HeroSection />
      <FormDetailsSplit />
      <FaqSection />
      <Footer />
    </div>
  );
}