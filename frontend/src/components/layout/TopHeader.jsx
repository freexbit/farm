import { headerStyle } from "./styles";

export function TopHeader({
  farmName,
  statusText = "시스템 정상 작동 중",
  timestamp = "2026년 12월 25일 (금) 18:20",
  userName = "김도현",
  userRole = "관리자",
  searchQuery = "",
  onSearchChange,
  onRefresh,
  loading,
}) {
  return (
    <header style={headerStyle}>
      <div style={{ flexShrink: 0, whiteSpace: "nowrap" }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>
          벼 스마트팜 통합 관리 시스템
        </div>
        <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
          {farmName}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 13, color: "#334155", flexShrink: 0, }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#15803d", fontWeight: 600 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", flexShrink: 0 }} />
            {statusText}
            </span>
            <span style={{ color: "#475569" }}>{timestamp}</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, paddingRight: 12, borderRight: "1px solid #e2e8f0", whiteSpace: "nowrap", flexShrink: 0, }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "#e2e8f0",
              color: "#334155",
              fontSize: 12,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {userName.slice(0, 1)}
          </div>
          <div style={{ lineHeight: 1.2 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{userName}</div>
            <div style={{ fontSize: 11, color: "#64748b" }}>{userRole}</div>
          </div>
        </div>

        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="검색"
          style={{
            width: 180,
            minWidth: 120,
            padding: "7px 12px",
            borderRadius: 8,
            border: "1px solid #cbd5e1",
            fontSize: 13,
            outline: "none",
          }}
        />

        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            title="새로고침"
            style={{
              padding: "7px 12px",
              borderRadius: 8,
              border: "1px solid #cbd5e1",
              background: "#ffffff",
              cursor: loading ? "not-allowed" : "pointer",
              fontSize: 12,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {loading ? "동기화..." : "새로고침"}
          </button>
        )}

        <span aria-hidden="true" style={{ fontSize: 16, color: "#475569", flexShrink: 0 }}>
          🔔
        </span>
      </div>
    </header>
  );
}