import { LayoutDashboard, UserPlus, Stethoscope, Building2, Globe, MapPin, LogOut, ChevronDown, Heart } from "lucide-react";
import type { Screen } from "../types";

const navItems = [
  { id: "dashboard" as Screen, label: "Dashboard", icon: LayoutDashboard },
  { id: "admision" as Screen, label: "Admisión & Citas", icon: UserPlus },
  { id: "ficha" as Screen, label: "Evaluación Médica", icon: Stethoscope },
  { id: "empresas" as Screen, label: "Empresas & Reportes", icon: Building2 },
];

export default function Sidebar({ active, onNavigate }: { active: Screen; onNavigate: (s: Screen) => void }) {
  return (
    <aside className="w-60 shrink-0 bg-[#0F172A] flex flex-col h-full">
      <div className="px-5 py-6 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#0284C7] flex items-center justify-center shrink-0">
            <Heart size={16} className="text-white" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Medyxia</p>
            <p className="text-slate-500 text-[10px] leading-tight">Tecnología en Salud</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-3 border-b border-white/[0.06]">
        <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] transition-colors">
          <div className="flex items-center gap-2">
            <MapPin size={13} className="text-slate-500" />
            <span className="text-slate-300 text-xs font-medium">Sede Principal</span>
          </div>
          <ChevronDown size={12} className="text-slate-500" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-3 text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-2">Principal</p>
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? "bg-[#0284C7] text-white shadow-lg shadow-sky-900/30"
                  : "text-slate-400 hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              <Icon size={16} strokeWidth={isActive ? 2.5 : 2} />
              {label}
            </button>
          );
        })}
        <div className="pt-4">
          <p className="px-3 text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-2">Demo</p>
          <button
            onClick={() => onNavigate("landing")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-white/[0.06] transition-all"
          >
            <Globe size={16} strokeWidth={2} />
            Landing Page
          </button>
        </div>
      </nav>

      <div className="px-4 py-4 border-t border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            RP
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-semibold truncate">Dr. Rolando P.</p>
            <p className="text-slate-500 text-[10px] truncate">Director Médico</p>
          </div>
          <button className="text-slate-600 hover:text-slate-400 transition-colors">
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
}
