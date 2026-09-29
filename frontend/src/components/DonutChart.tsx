export default function DonutChart({ data }: { data: { name: string; value: number; color: string }[] }) {
  const r = 38;
  const sw = 14;
  const circumference = 2 * Math.PI * r;
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const gap = 4;
  let cumulative = 0;
  return (
    <div className="relative w-32 h-32 mx-auto">
      <svg viewBox="0 0 100 100" className="w-full h-full" style={{ transform: "rotate(-90deg)" }}>
        {data.map((d) => {
          const length = Math.max(0, (d.value / total) * circumference - gap);
          const dashoffset = -cumulative;
          cumulative += length + gap;
          return (
            <circle
              key={d.name}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth={sw}
              strokeDasharray={`${length} ${circumference}`}
              strokeDashoffset={dashoffset}
              strokeLinecap="butt"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
        <span className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{total}</span>
        <span className="text-[10px] text-slate-400">total</span>
      </div>
    </div>
  );
}
