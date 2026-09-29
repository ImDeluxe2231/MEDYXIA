import svgPaths from "./svg-tuaxduksup";
import imgImage5 from "./afbd501003642155900608becaff8004822903be.png";
import imgImage7 from "./600579c15c2b1488eefbe121c7556a00f0eb0c77.png";
import imgImage8 from "./21eecb4c4a67536fac67c41472e0a8b3d2aa2735.png";
import imgImage9 from "./78cb899b57bbd4ed1194852ba3b046830d9f0196.png";
import imgImage11 from "./d3e0b41a5a38c6490d15b9106448345be3d50471.png";
type BotonConocerMasProps = {
  className?: string;
  property1?: "Default" | "Variant2" | "Variant3";
};

function BotonConocerMas({ className, property1 = "Default" }: BotonConocerMasProps) {
  if (property1 === "Variant2") {
    return (
      <button className={className || "bg-[rgba(87,208,134,0.32)] cursor-pointer h-[44px] relative rounded-[10px] w-[215px]"} data-name="Property 1=Variant2">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[10px] items-center justify-center p-[10px] relative size-full">
            <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-center text-white w-[141px]">conocer más</p>
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="proicons:cursor-click">
              <div className="absolute inset-[11.45%_13.13%_11.45%_15.82%]" data-name="Group">
                <div className="absolute inset-[-4.05%_-4.4%_-4.06%_-4.4%]">
                  <svg className="block size-full" fill="none" height="20.0043" preserveAspectRatio="none" viewBox="0 0 18.5517 20.0043" width="18.5517">
                    <g id="Group">
                      <path d={svgPaths.p2ee9b5f0} id="Vector" stroke="white" strokeLinejoin="round" strokeWidth="1.5" />
                      <path d={svgPaths.p35adee00} id="Vector_2" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </button>
    );
  }
  if (property1 === "Variant3") {
    return (
      <div className={className || "bg-[rgba(87,208,134,0.32)] h-[44px] relative rounded-[10px] w-[215px]"} data-name="Property 1=Variant3">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[10px] items-center justify-center p-[10px] relative size-full">
            <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-center text-white w-[141px]">conocer más</p>
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="proicons:cursor-click">
              <div className="absolute inset-[11.45%_13.13%_11.45%_15.82%]" data-name="Group">
                <div className="absolute inset-[-4.05%_-4.4%_-4.06%_-4.4%]">
                  <svg className="block size-full" fill="none" height="20.0043" preserveAspectRatio="none" viewBox="0 0 18.5517 20.0043" width="18.5517">
                    <g id="Group">
                      <path d={svgPaths.p2ee9b5f0} id="Vector" stroke="white" strokeLinejoin="round" strokeWidth="1.5" />
                      <path d={svgPaths.p35adee00} id="Vector_2" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={className || "bg-[#57d086] h-[44px] relative rounded-[10px] w-[215px]"} data-name="Property 1=Default">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center p-[10px] relative size-full">
          <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-center text-white w-[141px]">conocer más</p>
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="proicons:cursor-click">
            <div className="absolute inset-[11.45%_13.13%_11.45%_15.82%]" data-name="Group">
              <div className="absolute inset-[-4.05%_-4.4%_-4.06%_-4.4%]">
                <svg className="block size-full" fill="none" height="20.0043" preserveAspectRatio="none" viewBox="0 0 18.5517 20.0043" width="18.5517">
                  <g id="Group">
                    <path d={svgPaths.p2ee9b5f0} id="Vector" stroke="white" strokeLinejoin="round" strokeWidth="1.5" />
                    <path d={svgPaths.p35adee00} id="Vector_2" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
type ComponentProps = {
  className?: string;
  property1?: "Frame 21" | "Frame 22" | "Frame 23" | "Frame 24" | "Frame 25";
};

export default function Component({ className, property1 = "Frame 21" }: ComponentProps) {
  const isFrame21 = property1 === "Frame 21";
  const isFrame22 = property1 === "Frame 22";
  const isFrame22OrFrame23OrFrame24OrFrame25 = ["Frame 22", "Frame 23", "Frame 24", "Frame 25"].includes(property1);
  const isFrame23 = property1 === "Frame 23";
  const isFrame23OrFrame24OrFrame25 = ["Frame 23", "Frame 24", "Frame 25"].includes(property1);
  const isFrame24 = property1 === "Frame 24";
  const isFrame25 = property1 === "Frame 25";
  return (
    <div className={className || `h-[633px] relative ${isFrame23OrFrame24OrFrame25 ? "w-[1075px]" : isFrame22 ? "w-[1160px]" : "overflow-clip w-[1132px]"}`}>
      <div className={`absolute bg-[rgba(255,255,255,0)] h-[570px] overflow-clip top-0 w-[987px] ${isFrame23OrFrame24OrFrame25 ? "left-[46px]" : "left-[42px]"}`} data-name="carrusel comp">
        {["Frame 21", "Frame 22", "Frame 23", "Frame 25"].includes(property1) && (
          <div className={`absolute rounded-[22px] ${isFrame25 ? "bg-[#175c95] inset-[6.32%_0.27%_3.51%_29.62%] opacity-90 overflow-clip" : isFrame23 ? "bg-[#bfde80] inset-[6.32%_-116.79%_3.51%_146.24%]" : isFrame22 ? "bg-[#bfde80] inset-[6.32%_-195.97%_3.51%_223.97%]" : "bg-[#bfde80] inset-[6.32%_-264.93%_3.51%_294.03%]"}`} data-name="slide 5">
            {isFrame25 && (
              <>
                <div className="absolute left-[213.68px] rounded-[15px] size-[79px] top-[282px]" data-name="image 7">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[15px] size-full" src={imgImage7} />
                </div>
                <div className="absolute left-[122.68px] rounded-[15px] size-[80px] top-[282px]" data-name="image 8">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[15px] size-full" src={imgImage8} />
                </div>
                <div className="absolute left-[31.68px] rounded-[15px] size-[80px] top-[282px]" data-name="image 9">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[15px] size-full" src={imgImage9} />
                </div>
                <div className="absolute h-[67px] left-[321.68px] top-[375px] w-[260px]" />
                <div className="[word-break:break-word] absolute font-['Montserrat:Bold',sans-serif] font-bold h-[57px] leading-[0] left-[42.68px] text-[24px] text-justify text-white top-[127px] w-[260px] whitespace-pre-wrap">
                  <p className="leading-[normal] mb-0">Organizaciones que</p>
                  <p className="leading-[normal]">{` confían en Medyxia`}</p>
                </div>
                <div className="absolute content-stretch flex items-center justify-center left-[91.68px] p-[10px] top-[63px] w-[135px]">
                  <p className="[word-break:break-word] font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#a0ff69] text-[15px] text-justify whitespace-nowrap">Nuestros clientes</p>
                </div>
                <div className="absolute content-stretch flex items-center justify-center left-[60.68px] p-[10px] top-[194px] w-[226px]">
                  <div className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap">
                    <p className="leading-[normal] mb-0 whitespace-pre">{`Descubre  cómo nuetras soluciones `}</p>
                    <p className="leading-[normal] mb-0 whitespace-pre">{`se adaptan a las necesidades `}</p>
                    <p className="leading-[normal] whitespace-pre">de cada organización.</p>
                  </div>
                </div>
                <div className="absolute h-[529px] left-[255.68px] top-0 w-[806px]" data-name="image 11">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-[101.69%] left-0 max-w-none top-[-1.69%] w-full" src={imgImage11} />
                  </div>
                </div>
                <BotonConocerMas className="absolute bg-[#57d086] h-[44px] left-[60.68px] rounded-[10px] top-[398px] w-[215px]" />
              </>
            )}
          </div>
        )}
        <div className={`absolute bg-[rgba(24,230,147,0.92)] rounded-[22px] ${isFrame25 ? "inset-[6.32%_72.95%_3.51%_-43.07%]" : isFrame24 ? "inset-[6.32%_29.89%_3.51%_-0.28%]" : isFrame23 ? "inset-[6.32%_-43.66%_3.51%_73.12%]" : isFrame22 ? "inset-[6.32%_-119.73%_3.51%_149.34%]" : "inset-[6.32%_-191.43%_3.51%_220.53%]"}`} data-name="slide 4" />
        <div className={`absolute bg-[#4362eb] rounded-[22px] ${isFrame25 ? "inset-[6.32%_145.64%_3.51%_-115.75%]" : isFrame24 ? "inset-[6.32%_102.87%_3.51%_-73.26%]" : isFrame23 ? "inset-[6.32%_29.47%_3.51%_-0.01%]" : isFrame22 ? "inset-[6.32%_-46.7%_3.51%_74.7%]" : "inset-[6.32%_-117.93%_3.51%_147.03%]"}`} data-name="slide 3" />
        {isFrame22OrFrame23OrFrame24OrFrame25 && (
          <div className={`absolute bg-[#001368] rounded-[22px] ${isFrame25 ? "inset-[6.32%_218.32%_3.51%_-188.44%]" : isFrame24 ? "inset-[6.32%_175.85%_3.51%_-146.24%]" : isFrame23 ? "inset-[6.32%_102.6%_3.51%_-73.14%]" : "inset-[6.32%_27.94%_3.51%_0.06%] overflow-clip"}`} data-name="slide 2">
            {isFrame22 && (
              <>
                <div className="absolute h-[271px] left-[0.41px] top-0 w-[710px]" data-name="image 5">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-[189.67%] left-[-11.63%] max-w-none top-[-37.27%] w-[120.68%]" src={imgImage5} />
                  </div>
                </div>
                <div className="absolute content-stretch flex items-center justify-center left-[95.41px] p-[10px] top-[293px]" data-name="titulo centraliza">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[24px] text-center text-white w-[540px] whitespace-pre-wrap">{`Centraliza la información de tu  organización`}</p>
                </div>
                <div className="absolute content-stretch flex items-center justify-center left-[151.41px] p-[10px] top-[341px]" data-name="subtitulo">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[24px] text-center text-white w-[412px]">Gestiona tus procesos de forma mas ordenada y eficiente</p>
                </div>
                <div className="absolute bg-[#57d086] content-stretch flex gap-[10px] items-center justify-center left-[259.41px] p-[10px] rounded-[10px] top-[427px] w-[215px]" data-name="boton conocer mas">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-center text-white w-[141px]">conocer más</p>
                  <div className="overflow-clip relative shrink-0 size-[24px]" data-name="proicons:cursor-click">
                    <div className="absolute inset-[11.45%_13.13%_11.45%_15.82%]" data-name="Group">
                      <div className="absolute inset-[-4.05%_-4.4%_-4.06%_-4.4%]">
                        <svg className="block size-full" fill="none" height="20.0043" preserveAspectRatio="none" viewBox="0 0 18.5517 20.0043" width="18.5517">
                          <g id="Group">
                            <path d={svgPaths.p2ee9b5f0} id="Vector" stroke="white" strokeLinejoin="round" strokeWidth="1.5" />
                            <path d={svgPaths.p35adee00} id="Vector_2" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
        <div className={`absolute bg-[#80deb8] rounded-[22px] ${isFrame25 ? "inset-[6.32%_291.01%_3.51%_-261.12%]" : isFrame24 ? "inset-[6.32%_248.83%_3.51%_-219.22%]" : isFrame23 ? "inset-[6.32%_175.73%_3.51%_-146.27%]" : isFrame22 ? "inset-[6.32%_102.58%_3.51%_-74.58%]" : "inset-[6.32%_27.98%_3.51%_0.03%]"}`} data-name="slide 1" />
        {isFrame21 && (
          <div className="absolute bg-[#001368] inset-[6.32%_-46.49%_3.51%_74.49%] overflow-clip rounded-[22px]" data-name="slide 2">
            <div className="absolute h-[276px] left-[0.41px] top-0 w-[710px]" data-name="image 5">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[186.23%] left-[-11.63%] max-w-none top-[-34.78%] w-[120.68%]" src={imgImage5} />
              </div>
            </div>
            <div className="absolute content-stretch flex items-center justify-center left-[95.41px] p-[10px] top-[293px]" data-name="titulo centraliza">
              <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[24px] text-center text-white w-[540px] whitespace-pre-wrap">{`Centraliza la información de tu  organización`}</p>
            </div>
            <div className="absolute content-stretch flex items-center justify-center left-[151.41px] p-[10px] top-[341px]" data-name="subtitulo">
              <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[24px] text-center text-white w-[412px]">Gestiona tus procesos de forma mas ordenada y eficiente</p>
            </div>
            <div className="absolute bg-[#57d086] content-stretch flex gap-[10px] items-center justify-center left-[259.41px] p-[10px] rounded-[10px] top-[427px] w-[215px]" data-name="boton conocer mas">
              <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-center text-white w-[141px]">conocer más</p>
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="proicons:cursor-click">
                <div className="absolute inset-[11.45%_13.13%_11.45%_15.82%]" data-name="Group">
                  <div className="absolute inset-[-4.05%_-4.4%_-4.06%_-4.4%]">
                    <svg className="block size-full" fill="none" height="20.0043" preserveAspectRatio="none" viewBox="0 0 18.5517 20.0043" width="18.5517">
                      <g id="Group">
                        <path d={svgPaths.p2ee9b5f0} id="Vector" stroke="white" strokeLinejoin="round" strokeWidth="1.5" />
                        <path d={svgPaths.p35adee00} id="Vector_2" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {isFrame24 && (
          <div className="absolute bg-[#175c95] inset-[6.32%_-42.86%_3.51%_72.75%] opacity-90 overflow-clip rounded-[22px]" data-name="slide 5">
            <div className="absolute left-[213.68px] rounded-[15px] size-[79px] top-[282px]" data-name="image 7">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[15px] size-full" src={imgImage7} />
            </div>
            <div className="absolute left-[122.68px] rounded-[15px] size-[80px] top-[282px]" data-name="image 8">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[15px] size-full" src={imgImage8} />
            </div>
            <div className="absolute left-[31.68px] rounded-[15px] size-[80px] top-[282px]" data-name="image 9">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[15px] size-full" src={imgImage9} />
            </div>
            <div className="absolute h-[67px] left-[321.68px] top-[375px] w-[260px]" />
            <div className="[word-break:break-word] absolute font-['Montserrat:Bold',sans-serif] font-bold h-[57px] leading-[0] left-[42.68px] text-[24px] text-justify text-white top-[127px] w-[260px] whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">Organizaciones que</p>
              <p className="leading-[normal]">{` confían en Medyxia`}</p>
            </div>
            <div className="absolute content-stretch flex items-center justify-center left-[91.68px] p-[10px] top-[63px] w-[135px]">
              <p className="[word-break:break-word] font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#a0ff69] text-[15px] text-justify whitespace-nowrap">Nuestros clientes</p>
            </div>
            <div className="absolute content-stretch flex items-center justify-center left-[60.68px] p-[10px] top-[194px] w-[226px]">
              <div className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap">
                <p className="leading-[normal] mb-0 whitespace-pre">{`Descubre  cómo nuetras soluciones `}</p>
                <p className="leading-[normal] mb-0 whitespace-pre">{`se adaptan a las necesidades `}</p>
                <p className="leading-[normal] whitespace-pre">de cada organización.</p>
              </div>
            </div>
            <div className="absolute bg-[#57d086] content-stretch flex gap-[10px] h-[44px] items-center justify-center left-[71.68px] p-[10px] rounded-[10px] top-[387px] w-[215px]" data-name="boton conocer mas">
              <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-center text-white w-[141px]">conocer más</p>
              <div className="overflow-clip relative shrink-0 size-[24px]" data-name="proicons:cursor-click">
                <div className="absolute inset-[11.45%_13.13%_11.45%_15.82%]" data-name="Group">
                  <div className="absolute inset-[-4.05%_-4.4%_-4.06%_-4.4%]">
                    <svg className="block size-full" fill="none" height="20.0043" preserveAspectRatio="none" viewBox="0 0 18.5517 20.0043" width="18.5517">
                      <g id="Group">
                        <path d={svgPaths.p2ee9b5f0} id="Vector" stroke="white" strokeLinejoin="round" strokeWidth="1.5" />
                        <path d={svgPaths.p35adee00} id="Vector_2" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute h-[529px] left-[255.68px] top-0 w-[806px]" data-name="image 11">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[101.69%] left-0 max-w-none top-[-1.69%] w-full" src={imgImage11} />
              </div>
            </div>
          </div>
        )}
      </div>
      <div className={`absolute ${isFrame25 ? "inset-[88.78%_38.13%_8.69%_47.07%]" : isFrame24 ? "inset-[90.05%_38.13%_7.42%_47.07%]" : isFrame23 ? "inset-[90.05%_38.22%_7.42%_46.98%]" : isFrame22 ? "inset-[90.05%_42.66%_7.42%_43.62%]" : "inset-[90.05%_41.15%_7.42%_44.79%]"}`} data-name="nav">
        <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox={isFrame22OrFrame23OrFrame24OrFrame25 ? "0 0 159.14 16" : "0 0 159.145 16"} width={isFrame22OrFrame23OrFrame24OrFrame25 ? "159.14" : "159.145"}>
          <g id="nav">
            <path d={isFrame22OrFrame23OrFrame24OrFrame25 ? svgPaths.p8626c80 : svgPaths.p33e86000} fill={isFrame25 ? "#4B5563" : undefined} id="Ellipse 5" stroke="#4B5563" />
            <path d={isFrame22OrFrame23OrFrame24OrFrame25 ? svgPaths.p34888c00 : svgPaths.p18490c00} fill={isFrame24 ? "#4B5563" : undefined} id="Ellipse 4" stroke="#4B5563" />
            <path d={isFrame22OrFrame23OrFrame24OrFrame25 ? svgPaths.p1a307200 : svgPaths.p1b211e00} fill={isFrame23 ? "#4B5563" : undefined} id="Ellipse 3" stroke="#4B5563" />
            <path d={isFrame22OrFrame23OrFrame24OrFrame25 ? svgPaths.p2e1da280 : svgPaths.p3fd9fc80} fill={isFrame22 ? "#4B5563" : undefined} id="Ellipse 2" stroke="#4B5563" />
            <path d={isFrame22OrFrame23OrFrame24OrFrame25 ? svgPaths.p369f3f00 : svgPaths.p9c85700} fill={isFrame21 ? "#4B5563" : undefined} id="Ellipse 1" stroke="#374151" />
          </g>
        </svg>
      </div>
      {["Frame 22", "Frame 23", "Frame 24"].includes(property1) && (
        <button className={`absolute block cursor-pointer h-[45px] w-[42px] ${isFrame24 ? "left-[1045px] top-[270px]" : isFrame23 ? "left-[1033px] top-[270px]" : "left-[1029px] top-[276px]"}`} data-name="boton next">
          {isFrame22 && (
            <svg className="absolute block inset-0 size-full" fill="none" height="45" preserveAspectRatio="none" viewBox="0 0 42 45" width="42">
              <g id="Group 3">
                <ellipse cx="21" cy="22.5" fill="#7ADB6D" fillOpacity="0.42" id="Ellipse 2" rx="21" ry="22.5" />
                <path d={svgPaths.p13b17780} id="Vector 1" stroke="#FDFCFC" strokeWidth="6" />
              </g>
            </svg>
          )}
          {isFrame23 && (
            <div className="absolute inset-[0_-7.14%_0_7.14%]">
              <svg className="absolute block inset-0 size-full" fill="none" height="45" preserveAspectRatio="none" viewBox="0 0 42 45" width="42">
                <g id="Group 3">
                  <ellipse cx="21" cy="22.5" fill="#7ADB6D" fillOpacity="0.42" id="Ellipse 2" rx="21" ry="22.5" />
                  <path d={svgPaths.p13b17780} id="Vector 1" stroke="#FDFCFC" strokeWidth="6" />
                </g>
              </svg>
            </div>
          )}
        </button>
      )}
      {["Frame 21", "Frame 22", "Frame 23", "Frame 24"].includes(property1) && (
        <div className={`absolute ${isFrame24 ? "inset-[41.55%_0_51.34%_96.09%]" : isFrame23 ? "flex h-[45px] items-center justify-center left-[4px] top-[270px] w-[42px]" : isFrame22 ? "flex h-[45px] items-center justify-center left-px top-[276px] w-[42px]" : "flex h-[45px] items-center justify-center left-0 top-[263px] w-[42px]"}`}>
          {["Frame 21", "Frame 22", "Frame 23"].includes(property1) && (
            <div className="-scale-y-100 flex-none rotate-180">
              {["Frame 22", "Frame 23"].includes(property1) && (
                <button className="block cursor-pointer h-[45px] relative w-[42px]" data-name="boton ant">
                  {isFrame22 && (
                    <div className="absolute inset-[0_4.76%_0_-4.76%]">
                      <svg className="absolute block inset-0 size-full" fill="none" height="45" preserveAspectRatio="none" viewBox="0 0 42 45" width="42">
                        <g id="Group 3">
                          <ellipse cx="21" cy="22.5" fill="#7ADB6D" fillOpacity="0.42" id="Ellipse 2" rx="21" ry="22.5" />
                          <path d={svgPaths.p13b17780} id="Vector 1" stroke="#FDFCFC" strokeWidth="6" />
                        </g>
                      </svg>
                    </div>
                  )}
                  {isFrame23 && (
                    <svg className="absolute block inset-0 size-full" fill="none" height="45" preserveAspectRatio="none" viewBox="0 0 42 45" width="42">
                      <g id="Group 3">
                        <ellipse cx="21" cy="22.5" fill="#7ADB6D" fillOpacity="0.42" id="Ellipse 2" rx="21" ry="22.5" />
                        <path d={svgPaths.p13b17780} id="Vector 1" stroke="#FDFCFC" strokeWidth="6" />
                      </g>
                    </svg>
                  )}
                </button>
              )}
              {isFrame21 && (
                <div className="h-[45px] opacity-0 relative w-[42px]" data-name="boton ant">
                  <svg className="absolute block inset-0 size-full" fill="none" height="45" preserveAspectRatio="none" viewBox="0 0 42 45" width="42">
                    <g id="Group 3">
                      <ellipse cx="21" cy="22.5" fill="#E93C3C" id="Ellipse 2" rx="21" ry="22.5" />
                      <path d={svgPaths.p13b17780} id="Vector 1" stroke="#FDFCFC" strokeWidth="6" />
                    </g>
                  </svg>
                </div>
              )}
            </div>
          )}
          {isFrame24 && (
            <svg className="absolute block inset-0 size-full" fill="none" height="45" preserveAspectRatio="none" viewBox="0 0 42 45" width="42">
              <g id="Group 3">
                <ellipse cx="21" cy="22.5" fill="#7ADB6D" fillOpacity="0.42" id="Ellipse 2" rx="21" ry="22.5" />
                <path d={svgPaths.p13b17780} id="Vector 1" stroke="#FDFCFC" strokeWidth="6" />
              </g>
            </svg>
          )}
        </div>
      )}
      {isFrame21 && (
        <button className="absolute block cursor-pointer h-[45px] left-[1032px] top-[263px] w-[42px]" data-name="boton next">
          <svg className="absolute block inset-0 size-full" fill="none" height="45" preserveAspectRatio="none" viewBox="0 0 42 45" width="42">
            <g id="Group 3">
              <ellipse cx="21" cy="22.5" fill="#7ADB6D" fillOpacity="0.42" id="Ellipse 2" rx="21" ry="22.5" />
              <path d={svgPaths.p13b17780} id="Vector 1" stroke="#FDFCFC" strokeWidth="6" />
            </g>
          </svg>
        </button>
      )}
      {isFrame24 && (
        <div className="absolute flex h-[45px] items-center justify-center left-[3px] top-[263px] w-[42px]">
          <div className="-scale-y-100 flex-none rotate-180">
            <button className="block cursor-pointer h-[45px] relative w-[42px]" data-name="boton ant">
              <svg className="absolute block inset-0 size-full" fill="none" height="45" preserveAspectRatio="none" viewBox="0 0 42 45" width="42">
                <g id="Group 3">
                  <ellipse cx="21" cy="22.5" fill="#7ADB6D" fillOpacity="0.42" id="Ellipse 2" rx="21" ry="22.5" />
                  <path d={svgPaths.p13b17780} id="Vector 1" stroke="#FDFCFC" strokeWidth="6" />
                </g>
              </svg>
            </button>
          </div>
        </div>
      )}
      {isFrame25 && (
        <>
          <div className="absolute h-[45px] left-[1033px] opacity-0 top-[263px] w-[42px]" data-name="boton next">
            <svg className="absolute block inset-0 size-full" fill="none" height="45" preserveAspectRatio="none" viewBox="0 0 42 45" width="42">
              <g id="Group 3">
                <ellipse cx="21" cy="22.5" fill="#E93C3C" id="Ellipse 2" rx="21" ry="22.5" />
                <path d={svgPaths.p13b17780} id="Vector 1" stroke="#FDFCFC" strokeWidth="6" />
              </g>
            </svg>
          </div>
          <div className="absolute flex h-[45px] items-center justify-center left-[2px] top-[263px] w-[42px]">
            <div className="-scale-y-100 flex-none rotate-180">
              <button className="block cursor-pointer h-[45px] relative w-[42px]" data-name="boton ant">
                <svg className="absolute block inset-0 size-full" fill="none" height="45" preserveAspectRatio="none" viewBox="0 0 42 45" width="42">
                  <g id="Group 3">
                    <ellipse cx="21" cy="22.5" fill="#7ADB6D" fillOpacity="0.42" id="Ellipse 2" rx="21" ry="22.5" />
                    <path d={svgPaths.p13b17780} id="Vector 1" stroke="#FDFCFC" strokeWidth="6" />
                  </g>
                </svg>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}