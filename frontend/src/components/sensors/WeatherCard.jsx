import { cardStyle } from "../layout/styles";

const val = (v, fallback = "-") =>
  v === undefined || v === null || v === "" ? fallback : v;

export function WeatherCard({ weather }) {
  const forecast = Array.isArray(weather?.forecast) ? weather.forecast : [];

  return (
    <section style={cardStyle}>
      <div style={{ fontWeight: 700, textAlign: "center" }}>실시간 기상 및 영농 환경</div>
      <div style={{ fontSize: 32, fontWeight: 700, marginTop: 8, textAlign: "center" }}>
        {val(weather?.temp)}°C
      </div>
      <div style={{ fontSize: 13, color: "#475569", marginTop: 4, textAlign: "center" }}>
        {val(weather?.condition)} · 풍속 {val(weather?.wind)}m/s · 습도{" "}
        {val(weather?.humidity)}% · 일사량 {val(weather?.solar)}W/㎡
      </div>

      {forecast.length > 0 && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 8,
            marginTop: 12,
            fontSize: 12,
          }}
        >
          {forecast.map((f, idx) => (
            <div key={f.time ?? idx} style={{ textAlign: "center", flex: 1 }}>
              <div style={{ color: "#64748b" }}>{val(f.time)}</div>
              <strong>{val(f.temp)}°</strong>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}