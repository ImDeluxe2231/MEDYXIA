import { useState } from "react";
import { Search, Plus, Eye, Activity, CheckCircle, AlertTriangle, AlertCircle } from "lucide-react";
import AppHeader from "../components/AppHeader";
import DictamenBadge from "../components/DictamenBadge";
import ExamTag from "../components/ExamTag";
import DonutChart from "../components/DonutChart";
import BarChartSVG from "../components/BarChartSVG";
import { examTypeData, aptitudChartData, patients } from "../data";

export default function Dashboard({ onViewFicha }: { onViewFicha: () => void }) {
  const [search, setSearch] = useState("");
  const [empresaFilter, setEmpresaFilter] = useState("Todas");
  const [estadoFilter, setEstadoFilter] = useState("Todos");

  const filtered = patients.filter((p) => {
    const matchSearch =
      search === "" ||
      p.nombre.toLowerCase().includes(search.toLowerCase()) ||
      p.dni.includes(search);
    const matchEmpresa = empresaFilter === "Todas" || p.empresa === empresaFilter;
    const matchEstado =
      estadoFilter === "Todos" ||
      (estadoFilter === "Apto" && p.dictamen === "apto") ||
      (estadoFilter === "Observado" && p.dictamen === "observado") ||
      (estadoFilter === "No Apto" && p.dictamen === "no_apto") ||
      (estadoFilter === "Pendiente" && p.dictamen === null);
    return matchSearch && matchEmpresa && matchEstado;
  });

  return (
    <div className="flex-1 overflow-y-auto">
      <AppHeader title="Centro de Control Diario" />

      <div className="p-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Total Evaluaciones Hoy", value: "124", sub: "+12% vs ayer", icon: Activity, color: "bg-sky-500", light: "bg-sky-50", trend: true },
            { label: "Aptos", value: "98", sub: "79% del total", icon: CheckCircle, color: "bg-emerald-500", light: "bg-emerald-50", trend: true },
            { label: "Observados / Restricciones", value: "18", sub: "14.5% del total", icon: AlertTriangle, color: "bg-amber-500", light: "bg-amber-50", trend: false },
            { label: "No Aptos", value: "8", sub: "6.5% del total", icon: AlertCircle, color: "bg-red-500", light: "bg-red-50", trend: false },
          ].map(({ label, value, sub, icon: Icon, color, light, trend }) => (
            <div key={label} className="bg-white rounded-xl border border-slate-100 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <p className="text-xs font-medium text-slate-500 leading-tight max-w-[120px]">{label}</p>
                <div className={`w-9 h-9 ${light} rounded-lg flex items-center justify-center shrink-0`}>
                  <Icon size={17} className={color.replace("bg-", "text-")} />
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900 leading-none mb-1.5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{value}</p>
              <p className={`text-xs font-medium ${trend ? "text-emerald-600" : "text-slate-400"}`}>
                {trend && "↑ "}{sub}
              </p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 bg-white rounded-xl border border-slate-100 p-5">
            <div className="mb-5">
              <h3 className="text-sm font-semibold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Evaluaciones por Tipo de Examen</h3>
              <p className="text-xs text-slate-400 mt-0.5">Distribución del día de hoy · 124 evaluaciones</p>
            </div>
            <div className="px-2 pt-2">
              <BarChartSVG data={examTypeData} />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-100 p-5">
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Distribución de Aptitud</h3>
              <p className="text-xs text-slate-400 mt-0.5">Dictamen médico ocupacional</p>
            </div>
            <DonutChart data={aptitudChartData} />
            <div className="space-y-2 mt-3">
              {aptitudChartData.map((d) => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: d.color }} />
                    <span className="text-slate-600">{d.name}</span>
                  </div>
                  <span className="font-semibold text-slate-800">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Patient Table */}
        <div className="bg-white rounded-xl border border-slate-100">
          <div className="px-5 py-4 border-b border-slate-100">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-slate-900 shrink-0" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Pacientes y Evaluaciones del Día
              </h3>
              <div className="flex items-center gap-2 flex-1 justify-end flex-wrap">
                <div className="relative">
                  <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="DNI o nombre..."
                    className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg w-40 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 transition-all"
                  />
                </div>
                <select
                  value={empresaFilter}
                  onChange={(e) => setEmpresaFilter(e.target.value)}
                  className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition-all text-slate-700"
                >
                  <option>Todas</option>
                  {[...new Set(patients.map((p) => p.empresa))].map((e) => (
                    <option key={e}>{e}</option>
                  ))}
                </select>
                <select
                  value={estadoFilter}
                  onChange={(e) => setEstadoFilter(e.target.value)}
                  className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition-all text-slate-700"
                >
                  {["Todos", "Apto", "Observado", "No Apto", "Pendiente"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0284C7] text-white text-xs font-semibold rounded-lg hover:bg-[#0369A1] transition-colors shadow-sm">
                  <Plus size={13} />
                  Nueva Admisión
                </button>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  {["Hora", "DNI", "Paciente / Trabajador", "Empresa Cliente", "Protocolo", "Exámenes", "Dictamen", ""].map((h, i) => (
                    <th key={i} className="px-4 py-3 text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => (
                  <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/70 transition-colors">
                    <td className="px-4 py-3 text-xs font-mono text-slate-600">{p.hora}</td>
                    <td className="px-4 py-3 text-xs font-mono text-slate-500">{p.dni}</td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium text-slate-900">{p.nombre}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 max-w-[140px] truncate">{p.empresa}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-medium rounded">
                        {p.protocolo}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        <ExamTag done={p.triaje} label="Triaje" />
                        <ExamTag done={p.lab} label="Lab" />
                        <ExamTag done={p.audio} label="Audio" />
                        <ExamTag done={p.rayosX} label="RX" />
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <DictamenBadge dictamen={p.dictamen} />
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={onViewFicha}
                        className="flex items-center gap-1 px-2.5 py-1.5 border border-sky-200 text-sky-700 text-xs font-medium rounded-lg hover:bg-sky-50 transition-colors"
                      >
                        <Eye size={12} />
                        Ver Ficha
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">
                      No se encontraron pacientes con los filtros seleccionados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between">
            <p className="text-xs text-slate-400">{filtered.length} resultado{filtered.length !== 1 ? "s" : ""}</p>
            <div className="flex items-center gap-1">
              <button className="px-2 py-1 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded transition-colors">Anterior</button>
              <button className="px-2.5 py-1 text-xs bg-[#0284C7] text-white rounded font-medium">1</button>
              <button className="px-2 py-1 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded transition-colors">2</button>
              <button className="px-2 py-1 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded transition-colors">Siguiente</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
