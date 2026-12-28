import { cardStyle } from "../layout/styles";

const val = (v, fallback = "-") =>
  v === undefined || v === null || v === "" ? fallback : v;

export function WaterSoilCard({ water }) {
  const level = water?.level_cm ?? water?.water_cm;

  return (
    <section style={cardStyle}>
      <div style={{ fontWeight: 700, marginBottom: 10, textAlign: "center" }}>
        토양 및 논 물 수위 모니터링
      </div>
      <div style={{ display: "flex", justifyContent: "space-around", textAlign: "center" }}>
        <div>
          <div style={{ fontSize: 12, color: "#64748b" }}>논 물 수위</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: "#0d9488" }}>
            {val(level)} cm
          </div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: "#64748b" }}>토양 수분</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: "#16a34a" }}>
            {val(water?.moisture_pct)}%
          </div>
        </div>
      </div>
      <div style={{ marginTop: 10, fontSize: 12, color: "#475569", textAlign: "center" }}>
        토양 온도 {val(water?.soil_temp)}°C · EC {val(water?.ec)} dS/m · pH {val(water?.ph)}
      </div>
    </section>
  );
}