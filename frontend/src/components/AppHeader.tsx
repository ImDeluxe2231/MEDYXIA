import { Search, Bell, ChevronDown, MapPin } from "lucide-react";

export default function AppHeader({ title }: { title: string }) {
  return (
    <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 shrink-0">
      <div>
        <h1 className="text-base font-semibold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{title}</h1>
        <p className="text-xs text-slate-400">Domingo, 24 de Agosto de 2026</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar paciente, DNI..."
            className="pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-400 transition-all placeholder:text-slate-400"
          />
        </div>
        <button className="flex items-center gap-1.5 px-3 py-2 text-sm border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">
          <MapPin size={13} className="text-slate-400" />
          Sede Principal
          <ChevronDown size={13} className="text-slate-400" />
        </button>
        <button className="relative p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors">
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </button>
        <div className="flex items-center gap-2 pl-1">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
            RP
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-800 leading-tight">Dr. Rolando P.</p>
            <p className="text-[10px] text-slate-400 leading-tight">Director Médico</p>
          </div>
        </div>
      </div>
    </header>
  );
}
