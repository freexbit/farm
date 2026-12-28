import { cardStyle } from "../components/layout/styles";

export function SettingsPage({ onRefresh, loading }) {
  return (
    <section style={cardStyle}>
      <h2 style={{ margin: "0 0 10px", fontSize: 16 }}>설정</h2>
      <button
        type="button"
        onClick={onRefresh}
        disabled={loading}
        style={{
          padding: "8px 14px",
          borderRadius: 8,
          border: "1px solid #cbd5e1",
          background: "#ffffff",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "동기화 중..." : "대시보드 강제 동기화"}
      </button>
    </section>
  );
}