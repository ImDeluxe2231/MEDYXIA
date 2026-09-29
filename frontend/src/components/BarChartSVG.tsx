export default function BarChartSVG({ data }: { data: { tipo: string; evaluaciones: number }[] }) {
  const max = Math.max(...data.map((d) => d.evaluaciones));
  const h = 160;
  const barW = 48;
  const gap = 20;
  const labelH = 24;
  const totalW = data.length * (barW + gap) - gap;

  return (
    <svg viewBox={`0 0 ${totalW} ${h + labelH}`} className="w-full overflow-visible">
      {[0, 0.25, 0.5, 0.75, 1].map((pct) => (
        <line
          key={pct}
          x1={0}
          x2={totalW}
          y1={h - pct * h}
          y2={h - pct * h}
          stroke="#f1f5f9"
          strokeWidth={1}
        />
      ))}
      {data.map((d, i) => {
        const barH = (d.evaluaciones / max) * h;
        const x = i * (barW + gap);
        const y = h - barH;
        return (
          <g key={d.tipo}>
            <rect x={x} y={y} width={barW} height={barH} rx={5} fill="#0284C7" opacity={0.85} />
            <text x={x + barW / 2} y={y - 5} textAnchor="middle" fontSize={11} fontWeight="600" fill="#0F172A">
              {d.evaluaciones}
            </text>
            <text x={x + barW / 2} y={h + labelH - 4} textAnchor="middle" fontSize={10} fill="#94a3b8">
              {d.tipo}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
