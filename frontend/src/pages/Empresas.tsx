import { useState } from "react";
import { Building2, Users, ClipboardList, Download, Plus, Search, ChevronRight, RefreshCw, FileText } from "lucide-react";
import AppHeader from "../components/AppHeader";
import SectorBadge from "../components/SectorBadge";
import { companies, protocolExams } from "../data";
import type { EmpresasTab } from "../types";

export default function Empresas() {
  const [tab, setTab] = useState<EmpresasTab>("directorio");
  const [protocolExamState, setProtocolExamState] = useState(protocolExams.map((e) => ({ ...e })));

  const toggleExam = (id: number) => {
    setProtocolExamState((prev) => prev.map((e) => (e.id === id ? { ...e, obligatorio: !e.obligatorio } : e)));
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <AppHeader title="Gestión de Empresas, Protocolos & Reportes" />
      <div className="p-6 space-y-5">
        <div className="flex gap-2">
          {(["directorio", "protocolos", "portal"] as const).map((t) => {
            const labels = { directorio: "Directorio de Empresas", protocolos: "Configurador de Protocolos", portal: "Portal de Entrega" };
            const icons = { directorio: Building2, protocolos: ClipboardList, portal: Download };
            const Icon = icons[t];
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  tab === t ? "bg-[#0284C7] text-white shadow-sm" : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                <Icon size={14} />
                {labels[t]}
              </button>
            );
          })}
          <div className="flex-1" />
          <button className="flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors">
            <Plus size={14} />
            Nueva Empresa
          </button>
        </div>

        {tab === "directorio" && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Empresas Activas", value: companies.filter((c) => c.activa).length, icon: Building2, color: "text-sky-600 bg-sky-50" },
                { label: "Total Trabajadores Evaluados", value: companies.reduce((a, c) => a + c.trabajadores, 0).toLocaleString(), icon: Users, color: "text-emerald-600 bg-emerald-50" },
                { label: "Protocolos Configurados", value: companies.reduce((a, c) => a + c.protocolos, 0), icon: ClipboardList, color: "text-purple-600 bg-purple-50" },
              ].map(({ label, value, icon: Icon, color }) => (
                <div key={label} className="bg-white rounded-xl border border-slate-100 p-5 flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color} shrink-0`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{value}</p>
                    <p className="text-xs text-slate-500">{label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Directorio de Empresas Clientes</h3>
                <div className="relative">
                  <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input placeholder="Buscar empresa..." className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg w-44 focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition-all" />
                </div>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    {["RUC", "Razón Social", "Sector", "Trabajadores", "Protocolos", "Estado", ""].map((h, i) => (
                      <th key={i} className="px-4 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {companies.map((c) => (
                    <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50/70 transition-colors">
                      <td className="px-4 py-3 text-xs font-mono text-slate-500">{c.ruc}</td>
                      <td className="px-4 py-3 text-sm font-semibold text-slate-900">{c.razon}</td>
                      <td className="px-4 py-3"><SectorBadge sector={c.sector} /></td>
                      <td className="px-4 py-3 text-sm font-semibold text-slate-700">{c.trabajadores.toLocaleString()}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{c.protocolos} activos</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${c.activa ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-slate-100 text-slate-500 border border-slate-200"}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${c.activa ? "bg-emerald-500" : "bg-slate-400"}`} />
                          {c.activa ? "Activa" : "Inactiva"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="flex items-center gap-1 text-xs text-sky-600 font-medium hover:underline">
                          Ver <ChevronRight size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "protocolos" && (
          <div className="grid grid-cols-2 gap-5">
            <div className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-slate-900 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Configurador de Protocolo</h3>
              <p className="text-xs text-slate-400 mb-4">Define los exámenes obligatorios según el perfil de riesgo</p>
              <div className="mb-4">
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Empresa</label>
                <select className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition-all text-slate-700">
                  {companies.map((c) => <option key={c.id}>{c.razon}</option>)}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Perfil de Riesgo del Puesto</label>
                <select className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition-all text-slate-700">
                  <option>Alto Riesgo — Minería / Hidrocarburos</option>
                  <option>Riesgo Moderado — Construcción</option>
                  <option>Riesgo Estándar — Oficina / Administrativo</option>
                </select>
              </div>
              <p className="text-xs font-semibold text-slate-600 mb-2">Exámenes Auxiliares</p>
              <div className="space-y-2">
                {protocolExamState.map((ex) => (
                  <label key={ex.id} className="flex items-center justify-between px-3 py-2.5 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors">
                    <div>
                      <p className="text-xs font-semibold text-slate-800">{ex.nombre}</p>
                      <p className="text-[10px] text-slate-400">{ex.categoria}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {ex.obligatorio && <span className="text-[9px] font-bold text-sky-600 uppercase tracking-wide">Obligatorio</span>}
                      <div
                        onClick={() => toggleExam(ex.id)}
                        className={`w-10 h-5 rounded-full transition-colors cursor-pointer relative ${ex.obligatorio ? "bg-sky-500" : "bg-slate-300"}`}
                      >
                        <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${ex.obligatorio ? "translate-x-5" : "translate-x-0.5"}`} />
                      </div>
                    </div>
                  </label>
                ))}
              </div>
              <button className="w-full mt-4 py-2.5 bg-[#0284C7] text-white text-sm font-semibold rounded-lg hover:bg-[#0369A1] transition-colors">
                Guardar Protocolo
              </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-slate-900 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Matriz de Riesgo por Puesto</h3>
              <p className="text-xs text-slate-400 mb-4">Resumen de exámenes requeridos por nivel de exposición</p>
              <div className="space-y-3">
                {[
                  { puesto: "Operador de Maquinaria", riesgo: "Alto", examenes: ["EMO", "Lab", "Audio", "RX", "Espiro", "EKG"] },
                  { puesto: "Técnico Electricista", riesgo: "Alto", examenes: ["EMO", "Lab", "EKG", "Audio"] },
                  { puesto: "Administrador de Obra", riesgo: "Moderado", examenes: ["EMO", "Lab"] },
                  { puesto: "Guardia de Seguridad", riesgo: "Moderado", examenes: ["EMO", "Lab", "Audio"] },
                  { puesto: "Asistente Administrativo", riesgo: "Bajo", examenes: ["EMO"] },
                ].map(({ puesto, riesgo, examenes }) => (
                  <div key={puesto} className="flex items-center gap-3 px-3 py-3 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-slate-800">{puesto}</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {examenes.map((e) => (
                          <span key={e} className="px-1.5 py-0.5 bg-slate-100 text-slate-600 text-[9px] font-semibold rounded">{e}</span>
                        ))}
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                      riesgo === "Alto" ? "bg-red-50 text-red-700 border-red-200" :
                      riesgo === "Moderado" ? "bg-amber-50 text-amber-700 border-amber-200" :
                      "bg-emerald-50 text-emerald-700 border-emerald-200"
                    }`}>{riesgo}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "portal" && (
          <div className="bg-white rounded-xl border border-slate-100 p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Portal de Entrega en Tiempo Real</h3>
                <p className="text-xs text-slate-400 mt-0.5">Consolidados epidemiológicos y certificados disponibles para descarga inmediata</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#0284C7] text-white text-sm font-semibold rounded-lg hover:bg-[#0369A1] transition-colors">
                <RefreshCw size={14} />
                Sincronizar
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {companies.filter((c) => c.activa).map((c) => (
                <div key={c.id} className="border border-slate-200 rounded-xl p-4 hover:border-sky-200 hover:shadow-sm transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{c.razon}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{c.ruc}</p>
                    </div>
                    <SectorBadge sector={c.sector} />
                  </div>
                  <div className="flex gap-3 text-center mb-3">
                    <div className="flex-1 bg-slate-50 rounded-lg py-2">
                      <p className="text-lg font-bold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{c.trabajadores}</p>
                      <p className="text-[10px] text-slate-400">Evaluados</p>
                    </div>
                    <div className="flex-1 bg-emerald-50 rounded-lg py-2">
                      <p className="text-lg font-bold text-emerald-700" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{Math.round(c.trabajadores * 0.79)}</p>
                      <p className="text-[10px] text-slate-400">Aptos</p>
                    </div>
                    <div className="flex-1 bg-amber-50 rounded-lg py-2">
                      <p className="text-lg font-bold text-amber-700" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{Math.round(c.trabajadores * 0.14)}</p>
                      <p className="text-[10px] text-slate-400">Obs.</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-sky-50 text-sky-700 text-xs font-semibold rounded-lg hover:bg-sky-100 transition-colors border border-sky-200">
                      <Download size={12} />
                      Consolidado
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-slate-200 text-slate-600 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-colors">
                      <FileText size={12} />
                      Certificados
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
