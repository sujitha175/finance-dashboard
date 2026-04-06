const COLORS = [
  "#2a6b4f",
  "#3a8f6a",
  "#e07b39",
  "#d97706",
  "#7c5cbf",
  "#2980b9",
  "#c0392b",
  "#16a085",
];

function fmt(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}

export default function SpendingChart({ data }) {
  if (!data || data.length === 0) return <p>No data</p>;

  const top = data.slice(0, 6);
  const maxVal = top[0]?.value || 1;

  return (
    <div>
      {top.map((item, i) => {
        const pct = (item.value / maxVal) * 100;
        return (
          <div key={item.name} style={{ marginBottom: "10px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "4px",
              }}
            >
              <span
                style={{
                  fontSize: "12.5px",
                  color: "var(--text-secondary)",
                  fontWeight: 500,
                }}
              >
                {item.name}
              </span>
              <span
                style={{
                  fontSize: "12.5px",
                  color: "var(--text-primary)",
                  fontWeight: 600,
                }}
              >
                {fmt(item.value)}
              </span>
            </div>
            <div
              style={{
                height: "8px",
                background: "var(--surface2)",
                borderRadius: "4px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${pct}%`,
                  background: COLORS[i % COLORS.length],
                  borderRadius: "4px",
                  transition: "width 0.6s ease",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
