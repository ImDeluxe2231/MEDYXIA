import { useState } from "react";
import { Search, CheckCircle, Plus, Calendar, ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";
import AppHeader from "../components/AppHeader";
import { companies, protocolExams, triajeQueue, weekAppointments } from "../data";

const stationColors: Record<string, string> = {
  "Triaje": "bg-sky-50 text-sky-700 border-sky-200",
  "Laboratorio": "bg-purple-50 text-purple-700 border-purple-200",
  "Audiometría": "bg-amber-50 text-amber-700 border-amber-200",
  "Médico Occ.": "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function Admision() {
  const [dni, setDni] = useState("");
  const [found, setFound] = useState(false);
  const [selectedDay, setSelectedDay] = useState(0);

  const days = ["Lun 24", "Mar 25", "Mié 26", "Jue 27", "Vie 28"];

  const handleDniSearch = () => {
    if (dni.length >= 7) setFound(true);
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <AppHeader title="Admisión, Agendamiento & Citas" />
      <div className="p-6 grid grid-cols-3 gap-5">
        <div className="col-span-2 space-y-5">
          <div className="bg-white rounded-xl border border-slate-100 p-5">
            <h3 className="text-sm font-semibold text-slate-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Registro Ágil de Trabajador
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">DNI del Trabajador</label>
                <div className="flex gap-2">
                  <input
                    value={dni}
                    onChange={(e) => { setDni(e.target.value); setFound(false); }}
                    placeholder="Ej. 72453891"
                    maxLength={8}
                    className="flex-1 px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 transition-all font-mono"
                  />
                  <button
                    onClick={handleDniSearch}
                    className="px-4 py-2.5 bg-[#0284C7] text-white text-sm font-semibold rounded-lg hover:bg-[#0369A1] transition-colors"
                  >
                    <Search size={15} />
                  </button>
                </div>
                {found && (
                  <div className="mt-2 px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2">
                    <CheckCircle size={14} className="text-emerald-600" />
                    <span className="text-xs text-emerald-700 font-medium">Trabajador encontrado: Carlos Mendoza Ríos — Minera del Sur S.A.</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Apellidos y Nombres", placeholder: "Ej. Mendoza Ríos, Carlos Eduardo", value: found ? "Mendoza Ríos, Carlos Eduardo" : "" },
                  { label: "Edad", placeholder: "Ej. 38", value: found ? "38" : "" },
                ].map(({ label, placeholder, value }) => (
                  <div key={label}>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
                    <input
                      defaultValue={value}
                      placeholder={placeholder}
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 transition-all"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Sexo</label>
                  <select className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 transition-all text-slate-700">
                    <option>Masculino</option>
                    <option>Femenino</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Cargo / Puesto</label>
                  <input
                    defaultValue={found ? "Operador de Maquinaria" : ""}
                    placeholder="Ej. Operador de Maquinaria"
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Empresa Afiliada</label>
                  <select className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 transition-all text-slate-700">
                    {companies.map((c) => <option key={c.id}>{c.razon}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Protocolo de Exámenes Ocupacionales</label>
                <select className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 transition-all text-slate-700">
                  <option>Periódico Anual — Perfil: Alto Riesgo (Minería)</option>
                  <option>Ingreso — Perfil: Riesgo Moderado (Construcción)</option>
                  <option>Retiro — Estándar</option>
                  <option>Reincorporación — Post-Accidente</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-2">Exámenes del Protocolo Seleccionado</label>
                <div className="grid grid-cols-2 gap-2">
                  {protocolExams.map((ex) => (
                    <label key={ex.id} className="flex items-center gap-2.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer hover:bg-sky-50 hover:border-sky-200 transition-colors">
                      <input type="checkbox" defaultChecked={ex.obligatorio} className="accent-sky-600" />
                      <div>
                        <p className="text-xs font-medium text-slate-800">{ex.nombre}</p>
                        <p className="text-[10px] text-slate-400">{ex.categoria}{ex.obligatorio ? " · Obligatorio" : ""}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <button className="flex-1 py-2.5 bg-[#0284C7] text-white text-sm font-semibold rounded-lg hover:bg-[#0369A1] transition-colors shadow-sm">
                  Registrar y Admitir Paciente
                </button>
                <button className="px-4 py-2.5 border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors">
                  Limpiar
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-slate-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Agenda Semanal</h3>
              <div className="flex items-center gap-1">
                <button className="p-1 hover:bg-slate-100 rounded transition-colors">
                  <ChevronLeft size={14} className="text-slate-500" />
                </button>
                <button className="p-1 hover:bg-slate-100 rounded transition-colors">
                  <ChevronRight size={14} className="text-slate-500" />
                </button>
              </div>
            </div>
            <div className="flex gap-1 mb-3">
              {days.map((d, i) => (
                <button
                  key={d}
                  onClick={() => setSelectedDay(i)}
                  className={`flex-1 py-1.5 rounded-lg text-[10px] font-semibold transition-colors ${
                    selectedDay === i ? "bg-[#0284C7] text-white" : "text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <div className="space-y-2">
              {weekAppointments
                .filter((a) => a.day === selectedDay)
                .map((a, i) => (
                  <div key={i} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg border border-slate-100 bg-slate-50">
                    <div className="w-1 h-10 rounded-full shrink-0" style={{ background: a.color }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-800 truncate">{a.empresa}</p>
                      <p className="text-[10px] text-slate-400">{a.hour} · {a.count} trabajadores</p>
                    </div>
                    <Calendar size={13} className="text-slate-400 shrink-0" />
                  </div>
                ))}
              {weekAppointments.filter((a) => a.day === selectedDay).length === 0 && (
                <div className="py-6 text-center text-xs text-slate-400">Sin citas agendadas</div>
              )}
              <button className="w-full py-2 border border-dashed border-sky-300 text-sky-600 text-xs font-medium rounded-lg hover:bg-sky-50 transition-colors flex items-center justify-center gap-1">
                <Plus size={12} />
                Agendar empresa
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Cola de Atención</h3>
              <button className="p-1 hover:bg-slate-100 rounded transition-colors">
                <RefreshCw size={13} className="text-slate-500" />
              </button>
            </div>
            <div className="space-y-2">
              {triajeQueue.map((p, i) => (
                <div key={i} className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-slate-100 hover:border-slate-200 transition-colors">
                  <div className={`px-2 py-1 rounded text-[9px] font-bold border shrink-0 ${stationColors[p.estacion] || "bg-slate-50 text-slate-600 border-slate-200"}`}>
                    {p.estacion}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-800 truncate">{p.nombre}</p>
                    <p className="text-[10px] text-slate-400">{p.hora} · {p.espera} min espera</p>
                  </div>
                  <span className={`w-2 h-2 rounded-full shrink-0 ${p.espera < 15 ? "bg-emerald-400" : p.espera < 30 ? "bg-amber-400" : "bg-red-400"}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
