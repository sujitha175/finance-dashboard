export default function BalanceChart({ data }) {
  if (!data || data.length === 0) return <p>No data</p>;

  const W = 420;
  const H = 160;
  const PAD = { top: 16, right: 20, bottom: 32, left: 52 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;

  const maxVal = Math.max(...data.map((d) => d.balance));
  const minVal = Math.min(...data.map((d) => d.balance));
  const range = maxVal - minVal || 1;

  const xStep = chartW / (data.length - 1);
  const yScale = (v) => chartH - ((v - minVal) / range) * chartH;

  const points = data.map((d, i) => ({
    x: PAD.left + i * xStep,
    y: PAD.top + yScale(d.balance),
    ...d,
  }));

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath =
    linePath +
    ` L ${points[points.length - 1].x} ${PAD.top + chartH}` +
    ` L ${points[0].x} ${PAD.top + chartH} Z`;

  const fmtK = (n) =>
    n >= 100000 ? `${(n / 100000).toFixed(1)}L` : `${(n / 1000).toFixed(0)}k`;

  const yTicks = 4;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      style={{ overflow: "visible", display: "block" }}
    >
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Y grid + labels */}
      {Array.from({ length: yTicks + 1 }).map((_, i) => {
        const val = minVal + (range * i) / yTicks;
        const y = PAD.top + yScale(val);
        return (
          <g key={i}>
            <line
              x1={PAD.left}
              y1={y}
              x2={PAD.left + chartW}
              y2={y}
              stroke="var(--border)"
              strokeWidth="1"
            />
            <text
              x={PAD.left - 6}
              y={y + 4}
              textAnchor="end"
              fill="var(--text-muted)"
              fontSize="10"
            >
              {fmtK(val)}
            </text>
          </g>
        );
      })}

      {/* Area fill */}
      <path d={areaPath} fill="url(#areaGrad)" />

      {/* Line */}
      <path
        d={linePath}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Dots + X labels */}
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill="var(--accent)" />
          <circle
            cx={p.x}
            cy={p.y}
            r="7"
            fill="var(--accent)"
            opacity="0.15"
          />
          <text
            x={p.x}
            y={PAD.top + chartH + 18}
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="11"
          >
            {p.month}
          </text>
        </g>
      ))}
    </svg>
  );
}
