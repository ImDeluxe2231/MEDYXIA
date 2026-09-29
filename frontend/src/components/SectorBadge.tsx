const colors: Record<string, string> = {
  "Minería": "bg-amber-50 text-amber-700 border-amber-200",
  "Construcción": "bg-orange-50 text-orange-700 border-orange-200",
  "Hidrocarburos": "bg-sky-50 text-sky-700 border-sky-100",
  "Ingeniería": "bg-blue-50 text-blue-700 border-blue-200",
  "Manufactura": "bg-purple-50 text-purple-700 border-purple-200",
};

export default function SectorBadge({ sector }: { sector: string }) {
  return (
    <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium border ${colors[sector] || "bg-slate-50 text-slate-700 border-slate-200"}`}>
      {sector}
    </span>
  );
}
