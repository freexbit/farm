import { cardStyle } from "../components/layout/styles";

export function WaterControlPage({ valveAuto, valveSaving, onToggleValve }) {
  return (
    <section style={cardStyle}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0, fontSize: 16 }}>수자원 / 물꼬 제어</h2>
        <button
          type="button"
          onClick={onToggleValve}
          disabled={valveSaving}
          style={{
            padding: "6px 12px",
            borderRadius: 8,
            border: "1px solid #cbd5e1",
            background: valveAuto ? "#dcfce7" : "#f1f5f9",
            color: valveAuto ? "#166534" : "#334155",
            fontWeight: 600,
            cursor: valveSaving ? "not-allowed" : "pointer",
          }}
        >
          {valveSaving ? "저장 중..." : `자동 물꼬 ${valveAuto ? "ON" : "OFF"}`}
        </button>
      </div>
    </section>
  );
}