import { cardStyle } from "../components/layout/styles";

const val = (v, fallback = "-") =>
  v === undefined || v === null || v === "" ? fallback : v;

export function SensorsPage({ plots = [], water }) {
  const rows = Array.isArray(plots) ? plots : [];

  return (
    <section style={cardStyle}>
      <h2 style={{ margin: "0 0 14px", fontSize: 18, fontWeight: 700, textAlign: "center" }}>
        필지별 센서 및 환경 지표
      </h2>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 14,
            textAlign: "center",
          }}
        >
          <thead>
            <tr style={{ background: "#f1f5f9", color: "#334155" }}>
              <th style={{ padding: "12px 8px", borderBottom: "1px solid #e2e8f0" }}>필지</th>
              <th style={{ padding: "12px 8px", borderBottom: "1px solid #e2e8f0" }}>생육 단계</th>
              <th style={{ padding: "12px 8px", borderBottom: "1px solid #e2e8f0" }}>수위(cm)</th>
              <th style={{ padding: "12px 8px", borderBottom: "1px solid #e2e8f0" }}>토양 수분(%)</th>
              <th style={{ padding: "12px 8px", borderBottom: "1px solid #e2e8f0" }}>EC / pH</th>
              <th style={{ padding: "12px 8px", borderBottom: "1px solid #e2e8f0" }}>상태</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p, idx) => {
              const level = p.water_cm ?? p.water_level_cm ?? water?.level_cm;
              const moisture = p.moisture_pct ?? water?.moisture_pct;
              const ec = p.ec ?? water?.ec;
              const ph = p.ph ?? water?.ph;

              return (
                <tr key={p.id ?? idx} style={{ borderBottom: "1px solid #eef2f6" }}>
                  <td style={{ padding: "14px 8px", fontWeight: 700 }}>{val(p.id)}</td>
                  <td style={{ padding: "14px 8px" }}>{val(p.stage, "분얼기")}</td>
                  <td style={{ padding: "14px 8px" }}>{val(level)}</td>
                  <td style={{ padding: "14px 8px" }}>{val(moisture)}</td>
                  <td style={{ padding: "14px 8px" }}>
                    {val(ec)} / {val(ph)}
                  </td>
                  <td style={{ padding: "14px 8px" }}>{val(p.status, "양호")}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}