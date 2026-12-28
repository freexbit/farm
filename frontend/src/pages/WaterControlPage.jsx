import { cardStyle } from "../components/layout/styles";
import { ValveToggle } from "../components/controls/ValveToggle";

const getWater = (p) => p?.water_cm ?? p?.water_level_cm ?? 0;

export function WaterControlPage({
  plots = [],
  valveAuto = false,
  valveSaving = false,
  onToggleValve,
}) {
  const list = Array.isArray(plots) ? plots : [];

  return (
    <section style={cardStyle}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          marginBottom: 16,
          flexWrap: "wrap",
        }}
      >
        <div style={{ fontWeight: 700 }}>자동 물꼬 및 수자원 제어</div>
        <ValveToggle
          valveAuto={Boolean(valveAuto)}
          valveSaving={Boolean(valveSaving)}
          onToggleValve={() => onToggleValve?.(!valveAuto)}
        />
      </div>

      {list.length === 0 ? (
        <div
          style={{
            padding: 24,
            borderRadius: 8,
            border: "1px dashed #cbd5e1",
            color: "#64748b",
            textAlign: "center",
            fontSize: 14,
          }}
        >
          표시할 필지 수위 데이터가 없습니다.
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {list.map((p, idx) => {
            const water = Number(getWater(p));
            const needsWater = Number.isFinite(water) && water < 3.5;

            return (
              <div
                key={p.id ?? idx}
                style={{ padding: 12, border: "1px solid #cbd5e1", borderRadius: 8 }}
              >
                <strong>{p.id ?? "-"}</strong>
                <div style={{ fontSize: 13, margin: "6px 0" }}>
                  현재 수위: {Number.isFinite(water) ? water : "-"} cm
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: needsWater ? "#0288d1" : "#15803d",
                    fontWeight: 600,
                  }}
                >
                  {needsWater ? "급수 권장" : "적정 수위 유지"}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}