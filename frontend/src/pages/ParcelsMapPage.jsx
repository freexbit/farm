import { cardStyle } from "../components/layout/styles";

const PLOT_STYLE = {
  "A-1": { bg: "#2e7d32", color: "#ffffff" },
  "A-2": { bg: "#7bc67e", color: "#ffffff" },
  "B-1": { bg: "#0284c7", color: "#ffffff" },
  "B-2": { bg: "#2e7d32", color: "#ffffff" },
  "C-1": { bg: "#f4b932", color: "#1e293b" },
  "C-2": { bg: "#2e7d32", color: "#ffffff" },
};

const pickWater = (p) =>
  p?.water_level_cm ?? p?.waterLevel ?? p?.water_cm ?? p?.level_cm ?? "-";

export function ParcelsMapPage({ plots = [], selectedPlot, onSelectPlot }) {
  const list = Array.isArray(plots) ? plots : [];
  const active = list.find((p) => p.id === selectedPlot) ?? list[0] ?? null;

  return (
    <section style={cardStyle}>
      <h2 style={{ margin: "0 0 14px", fontSize: 17, fontWeight: 700, textAlign: "center" }}>
        필지 위성 지도 및 생육 분석 (NDVI)
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {list.map((p) => {
          const isSelected = p.id === active?.id;
          const theme = PLOT_STYLE[p.id] ?? { bg: "#dcfce7", color: "#0f172a" };
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectPlot?.(p.id)}
              style={{
                padding: "20px 12px",
                borderRadius: 12,
                border: isSelected ? "3px solid #0f172a" : "1px solid transparent",
                background: p.color ?? theme.bg,
                color: theme.color,
                cursor: "pointer",
                textAlign: "center",
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 16 }}>{p.id}</div>
              <div style={{ fontSize: 13, marginTop: 4, opacity: 0.95 }}>
                수위 {pickWater(p)}cm
              </div>
            </button>
          );
        })}
      </div>

      {active && (
        <div
          style={{
            marginTop: 14,
            padding: "12px 16px",
            borderRadius: 10,
            border: "1px solid #e2e8f0",
            background: "#f8fafc",
            fontSize: 14,
            textAlign: "center",
          }}
        >
          <strong>{active.id} 필지</strong> · {active.stage ?? "분얼기"} · 수위{" "}
          {pickWater(active)}cm · 상태: {active.status ?? "양호"}
        </div>
      )}
    </section>
  );
}