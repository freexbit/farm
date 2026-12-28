import { sidebarStyle } from "./styles";

const MENU_ICONS = {
  "통합 대시보드": "⊞",
  "대시보드": "⊞",
  "필지/생육 모니터링": "🗺",
  "필지 위성 지도": "🗺",
  "수자원/물꼬 제어": "💧",
  "생육 및 센서 모니터링": "🌱",
  "농작업/영농일지": "📋",
  "영농 작업 일지": "📋",
  "병해충 AI 진단": "🛡",
  "기기/드론 제어": "🛸",
  "경보/리포트": "📊",
  "시스템 진단": "⚙",
  "설정": "⚙",
};

export function Sidebar({ menus = [], activeMenu, onSelectMenu }) {
  const items = Array.isArray(menus) ? menus : [];

  return (
    <aside style={sidebarStyle}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "4px 8px 16px",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            background: "#eaf6ee",
            color: "#1f7a46",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 17,
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          🌱
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#14532d", lineHeight: 1.15 }}>
            스마트 벼 농사
          </div>
          <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>
            실시간 관리 시스템
          </div>
        </div>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 8 }}>
        {items.map((menu) => {
          const active = menu === activeMenu;
          return (
            <button
              key={menu}
              type="button"
              onClick={() => onSelectMenu(menu)}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: 10,
                textAlign: "left",
                padding: "10px 12px 10px 16px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                fontSize: 13.5,
                fontWeight: active ? 700 : 500,
                background: active ? "#e9f5ee" : "transparent",
                color: active ? "#15803d" : "#475569",
                whiteSpace: "nowrap",
              }}
            >
              {active && (
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: 3,
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: 4,
                    height: 22,
                    borderRadius: 999,
                    background: "#15803d",
                  }}
                />
              )}
              <span style={{ width: 18, textAlign: "center", fontSize: 14, flexShrink: 0 }}>
                {MENU_ICONS[menu] ?? "•"}
              </span>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{menu}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}