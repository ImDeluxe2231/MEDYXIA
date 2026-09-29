import { useState } from "react";
import { Building2, Calendar, Activity, FileText, CheckCircle, AlertTriangle, AlertCircle, Check, Shield, Layers, Printer, Download, Headphones, ExternalLink } from "lucide-react";
import AppHeader from "../components/AppHeader";
import type { FichaTab, Aptitud } from "../types";

const aptitudConfig = {
  apto: { color: "border-emerald-500 bg-emerald-50", text: "text-emerald-700" },
  observado: { color: "border-amber-500 bg-amber-50", text: "text-amber-700" },
  no_apto: { color: "border-red-500 bg-red-50", text: "text-red-700" },
};

const restrictionsList = [
  "Protección auditiva obligatoria (>85 dB)",
  "Evitar trabajo en altura > 1.80m",
  "Restricción de manejo de maquinaria pesada",
  "Control médico mensual obligatorio",
  "Uso de soporte lumbar en tareas de carga",
  "No exposición a sílice libre sin EPP",
];

export default function Ficha() {
  const [fichaTab, setFichaTab] = useState<FichaTab>("anamnesis");
  const [aptitud, setAptitud] = useState<Aptitud>("apto");
  const [restrictions, setRestrictions] = useState<string[]>(["Protección auditiva obligatoria (>85 dB)"]);
  const [signed, setSigned] = useState(false);

  const toggleRestriction = (r: string) => {
    setRestrictions((prev) => prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]);
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <AppHeader title="Ficha de Evaluación Médica Ocupacional" />
      <div className="p-6 space-y-5">
        {/* Patient Banner */}
        <div className="bg-white rounded-xl border border-slate-100 px-6 py-5">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-sky-400 to-blue-700 flex items-center justify-center text-white text-xl font-bold shrink-0" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              CM
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Carlos Eduardo Mendoza Ríos
                  </h2>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    <span className="text-xs text-slate-500 font-mono">DNI: 72453891</span>
                    <span className="text-xs text-slate-400">·</span>
                    <span className="text-xs text-slate-500">38 años · Masculino</span>
                    <span className="text-xs text-slate-400">·</span>
                    <span className="text-xs text-slate-500">Operador de Maquinaria</span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 text-sky-700 text-xs font-semibold rounded-full border border-sky-200">
                  <FileText size={11} />
                  Periódico Anual
                </span>
              </div>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1.5">
                  <Building2 size={13} className="text-slate-400" />
                  <span className="text-xs font-semibold text-slate-700">Minera del Sur S.A.</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-slate-400" />
                  <span className="text-xs text-slate-500">24 Ago 2026 · 07:45</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Activity size={13} className="text-slate-400" />
                  <span className="text-xs text-slate-500">Cod. Evaluación: MED-2026-04291</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-[1fr_300px] gap-5 items-start">
          {/* Left: Tabs */}
          <div className="bg-white rounded-xl border border-slate-100">
            <div className="flex border-b border-slate-100">
              {([
                { id: "anamnesis" as FichaTab, label: "1. Anamnesis y Antecedentes" },
                { id: "examenes" as FichaTab, label: "2. Exámenes Auxiliares" },
                { id: "conclusiones" as FichaTab, label: "3. Conclusiones" },
              ] as const).map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => setFichaTab(id)}
                  className={`px-5 py-3.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
                    fichaTab === id ? "border-[#0284C7] text-[#0284C7]" : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="p-5">
              {fichaTab === "anamnesis" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Motivo de Evaluación</label>
                    <textarea
                      defaultValue="Control médico periódico anual correspondiente al período 2026. Trabajador con 6 años de antigüedad en puesto de operador de maquinaria pesada."
                      rows={2}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 resize-none focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Tiempo de servicio en el puesto", value: "6 años 3 meses" },
                      { label: "Jornada laboral", value: "12 horas / guardia 14x7" },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
                        <input defaultValue={value} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition-all" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">Antecedentes Personales</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: "Hipertensión", checked: false },
                        { label: "Diabetes Mellitus", checked: false },
                        { label: "Asma / EPOC", checked: false },
                        { label: "Cardiopatía", checked: false },
                        { label: "Cirugías previas", checked: true },
                        { label: "Traumatismos", checked: true },
                      ].map(({ label, checked }) => (
                        <label key={label} className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                          <input type="checkbox" defaultChecked={checked} className="accent-sky-600 shrink-0" />
                          {label}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Antecedentes Ocupacionales</label>
                    <textarea
                      defaultValue="Anterior empleo: Minería subterránea (2015-2019, 4 años). Exposición previa a ruido industrial, polvo de sílice y vibraciones de cuerpo entero. Sin accidentes laborales registrados."
                      rows={3}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 resize-none focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Síntomas Actuales</label>
                    <textarea
                      defaultValue="Paciente refiere hipoacusia leve bilateral de larga evolución. Niega tinnitus activo. Sin disnea de esfuerzo. Dorsalgia ocasional post-jornada laboral."
                      rows={3}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 resize-none focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition-all"
                    />
                  </div>
                </div>
              )}

              {fichaTab === "examenes" && (
                <div className="space-y-5">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 mb-2 uppercase tracking-wide">Laboratorio</h4>
                    <div className="border border-slate-200 rounded-lg overflow-hidden">
                      <table className="w-full text-xs">
                        <thead className="bg-slate-50">
                          <tr>
                            {["Examen", "Resultado", "Unidad", "Referencia", "Estado"].map((h) => (
                              <th key={h} className="px-3 py-2 text-left text-[10px] font-semibold text-slate-500 uppercase">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {[
                            { ex: "Hemoglobina", result: "14.8", unit: "g/dL", ref: "13.5–17.5", ok: true },
                            { ex: "Glucosa en ayunas", result: "98", unit: "mg/dL", ref: "<100", ok: true },
                            { ex: "Colesterol Total", result: "218", unit: "mg/dL", ref: "<200", ok: false },
                            { ex: "Triglicéridos", result: "145", unit: "mg/dL", ref: "<150", ok: true },
                            { ex: "Creatinina", result: "0.92", unit: "mg/dL", ref: "0.7–1.2", ok: true },
                          ].map(({ ex, result, unit, ref, ok }) => (
                            <tr key={ex} className="hover:bg-slate-50">
                              <td className="px-3 py-2 font-medium text-slate-800">{ex}</td>
                              <td className="px-3 py-2 font-bold font-mono" style={{ color: ok ? "#059669" : "#DC2626" }}>{result}</td>
                              <td className="px-3 py-2 text-slate-500">{unit}</td>
                              <td className="px-3 py-2 text-slate-400">{ref}</td>
                              <td className="px-3 py-2">
                                {ok ? <span className="text-emerald-600 font-semibold">Normal</span> : <span className="text-amber-600 font-semibold">Elevado</span>}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-800 mb-2 uppercase tracking-wide flex items-center gap-1.5">
                      <Headphones size={13} className="text-sky-600" />
                      Audiometría Tonal Liminar
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {["Oído Derecho", "Oído Izquierdo"].map((ear, i) => (
                        <div key={ear} className="px-4 py-3 border border-slate-200 rounded-lg bg-slate-50">
                          <p className="text-xs font-semibold text-slate-700 mb-2">{ear}</p>
                          <div className="flex gap-2 flex-wrap">
                            {[500, 1000, 2000, 4000, 8000].map((hz, j) => {
                              const vals = i === 0 ? [20, 20, 30, 45, 40] : [25, 25, 35, 50, 45];
                              const val = vals[j];
                              return (
                                <div key={hz} className="text-center">
                                  <p className="text-[9px] text-slate-400">{hz >= 1000 ? `${hz / 1000}k` : hz}</p>
                                  <p className={`text-xs font-bold ${val > 25 ? "text-amber-600" : "text-slate-700"}`}>{val}</p>
                                </div>
                              );
                            })}
                          </div>
                          <p className="text-[10px] text-amber-600 font-medium mt-2">
                            {i === 0 ? "Hipoacusia leve en 4kHz" : "Hipoacusia leve en 4–8kHz"}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-800 mb-2 uppercase tracking-wide">Espirometría</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "CVF", value: "4.52 L", pct: "96%" },
                        { label: "VEF₁", value: "3.78 L", pct: "94%" },
                        { label: "VEF₁/CVF", value: "0.84", pct: "Normal" },
                      ].map(({ label, value, pct }) => (
                        <div key={label} className="px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 text-center">
                          <p className="text-xs font-semibold text-slate-600 mb-1">{label}</p>
                          <p className="text-lg font-bold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{value}</p>
                          <p className="text-[10px] font-semibold text-emerald-600">{pct} previsto</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-800 mb-2 uppercase tracking-wide">Radiografía de Tórax PA</h4>
                    <div className="flex items-center gap-3 px-4 py-3 border border-slate-200 rounded-lg bg-slate-50">
                      <div className="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center shrink-0">
                        <FileText size={18} className="text-slate-500" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-slate-800">RX_Torax_CM_240826.pdf</p>
                        <p className="text-[10px] text-slate-500">Sin imágenes de condensación ni adenopatías. Silueta cardíaca normal.</p>
                      </div>
                      <button className="flex items-center gap-1 px-3 py-1.5 border border-sky-200 text-sky-700 text-xs font-medium rounded-lg hover:bg-sky-50 transition-colors">
                        <ExternalLink size={11} />
                        Ver PDF
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {fichaTab === "conclusiones" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Diagnóstico Clínico Ocupacional</label>
                    <textarea
                      defaultValue={"1. Hipoacusia neurosensorial bilateral leve, inducida por ruido (HINIR) — CIE-10: H83.3\n2. Dislipidemia mixta leve (colesterol elevado) — CIE-10: E78.2\n3. Dorsalgia crónica de origen ocupacional — CIE-10: M54.5"}
                      rows={4}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 resize-none focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition-all font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Recomendaciones Médicas</label>
                    <textarea
                      defaultValue={"— Uso obligatorio de protección auditiva tipo orejera en zonas de ruido > 85 dB.\n— Dieta hipolipemiante y control con médico internista en 30 días.\n— Ejercicios de columna lumbar. Evitar sobrecarga postural sin pausas activas.\n— Próxima evaluación periódica: Agosto 2027."}
                      rows={4}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 resize-none focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition-all"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Dictamen Panel */}
          <div className="bg-white rounded-xl border border-slate-100 p-5">
            <h3 className="text-sm font-semibold text-slate-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Panel de Dictamen</h3>

            <div className="space-y-2 mb-4">
              {(["apto", "observado", "no_apto"] as Aptitud[]).map((v) => {
                const cfg = aptitudConfig[v];
                const labels = { apto: "Apto", observado: "Apto con Restricciones", no_apto: "No Apto" };
                const icons = { apto: CheckCircle, observado: AlertTriangle, no_apto: AlertCircle };
                const Icon = icons[v];
                return (
                  <button
                    key={v}
                    onClick={() => setAptitud(v)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all ${
                      aptitud === v ? cfg.color : "border-slate-200 hover:border-slate-300 bg-white"
                    }`}
                  >
                    <Icon size={18} className={aptitud === v ? cfg.text : "text-slate-400"} />
                    <span className={`text-sm font-semibold ${aptitud === v ? cfg.text : "text-slate-600"}`}>{labels[v]}</span>
                    {aptitud === v && <Check size={14} className={`ml-auto ${cfg.text}`} />}
                  </button>
                );
              })}
            </div>

            {aptitud === "observado" && (
              <div className="mb-4">
                <p className="text-xs font-semibold text-slate-600 mb-2">Restricciones Laborales</p>
                <div className="space-y-1.5">
                  {restrictionsList.map((r) => (
                    <label key={r} className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={restrictions.includes(r)}
                        onChange={() => toggleRestriction(r)}
                        className="mt-0.5 accent-amber-600 shrink-0"
                      />
                      <span className="text-xs text-slate-700 leading-tight">{r}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-4">
              <p className="text-xs font-semibold text-slate-600 mb-2">Firma Digital del Médico</p>
              <div
                className="border-2 border-dashed border-slate-200 rounded-xl p-4 bg-slate-50 cursor-pointer hover:border-sky-300 hover:bg-sky-50/50 transition-all"
                onClick={() => setSigned(true)}
              >
                {signed ? (
                  <div className="text-center">
                    <svg viewBox="0 0 180 50" className="w-full h-12 mb-1">
                      <path d="M 10 35 C 30 10, 45 45, 70 25 C 90 10, 100 40, 130 20 C 150 10, 160 35, 175 30" stroke="#0F172A" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="flex items-center justify-center gap-1">
                      <Shield size={11} className="text-emerald-600" />
                      <span className="text-[10px] text-emerald-700 font-semibold">Firmado digitalmente</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-2">
                    <Layers size={20} className="text-slate-400 mx-auto mb-1.5" />
                    <p className="text-xs text-slate-500">Clic para firmar</p>
                  </div>
                )}
              </div>
              <div className="mt-2 text-center">
                <p className="text-[10px] text-slate-600 font-semibold">Dr. Rolando Paredes Soto</p>
                <p className="text-[10px] text-slate-400">CMP: 89.247 · Médico Ocupacional</p>
              </div>
            </div>

            <button
              className={`w-full py-3 rounded-xl text-sm font-bold transition-all ${
                signed ? "bg-[#0284C7] text-white hover:bg-[#0369A1] shadow-lg shadow-sky-200" : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
              disabled={!signed}
            >
              <span className="flex items-center justify-center gap-2">
                <Shield size={15} />
                Firmar y Emitir Certificado
              </span>
            </button>
            {!signed && <p className="text-[10px] text-slate-400 text-center mt-1.5">Requiere firma digital para emitir</p>}

            {signed && (
              <div className="mt-3 flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-slate-200 text-slate-600 text-xs font-medium rounded-lg hover:bg-slate-50 transition-colors">
                  <Printer size={13} />
                  Imprimir
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-slate-200 text-slate-600 text-xs font-medium rounded-lg hover:bg-slate-50 transition-colors">
                  <Download size={13} />
                  PDF
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
