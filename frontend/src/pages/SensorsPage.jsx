import { cardStyle } from "../components/layout/styles";

export function SensorsPage({ weather = {}, water = {} }) {
  const temp = weather.temp_c ?? weather.temp ?? 24;
  const hourly = Array.isArray(weather.hourly)
    ? weather.hourly
    : [
        { time: "12시", temp: 25 },
        { time: "15시", temp: 27 },
        { time: "18시", temp: 22 },
        { time: "21시", temp: 18 },
      ];

  const level = water.water_level_cm ?? water.level_cm ?? water.level ?? 3.8;
  const moisture = water.moisture_pct ?? water.moisture ?? 74;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <section style={{ ...cardStyle, textAlign: "center" }}>
        <h2 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 700 }}>
          실시간 기상 및 영농 환경
        </h2>
        <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.1 }}>{temp}°C</div>
        <div style={{ fontSize: 12.5, color: "#64748b", marginTop: 6 }}>
          {weather.condition ?? "맑음"} · 풍속 {weather.wind_ms ?? 2.3}m/s · 습도{" "}
          {weather.humidity ?? 62}% · 일사량 {weather.solar_wm2 ?? 540}W/m²
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${hourly.length}, 1fr)`,
            gap: 8,
            marginTop: 16,
            paddingTop: 12,
            borderTop: "1px solid #f1f5f9",
          }}
        >
          {hourly.map((h) => (
            <div key={h.time}>
              <div style={{ fontSize: 12, color: "#64748b" }}>{h.time}</div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{h.temp}°</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ ...cardStyle, textAlign: "center" }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 17, fontWeight: 700 }}>
          토양 및 논 물 수위 모니터링
        </h2>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          <div>
            <div style={{ fontSize: 12, color: "#64748b" }}>논 물 수위</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: "#15803d", marginTop: 2 }}>
              {level} cm
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: "#64748b" }}>토양 수분</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: "#15803d", marginTop: 2 }}>
              {moisture}%
            </div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: "#64748b", marginTop: 12 }}>
          토양 온도 {water.temp_c ?? 21.5}°C · EC {water.ec ?? 0.65} dS/m · pH{" "}
          {water.ph ?? 6.4}
        </div>
      </section>
    </div>
  );
}