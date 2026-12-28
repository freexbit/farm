export function ValveToggle({ valveAuto, valveSaving, onToggleValve }) {
  return (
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
  );
}