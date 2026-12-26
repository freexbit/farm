import { sidebarStyle } from "./styles";

export function Sidebar({ menus = [], activeMenu, onSelectMenu }) {
  const items = Array.isArray(menus) ? menus : [];

  return (
    <aside style={sidebarStyle}>
      <div style={{ padding: "4px 8px 14px", borderBottom: "1px solid #2b4c36" }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#1b5e20" }}>스마트 벼 농사</div>
        <div style={{ fontSize: 12, color: "#1b5e20", marginTop: 4 }}>실시간 관리 시스템</div>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 6 }}>
        {items.map((menu) => {
          const active = menu === activeMenu;
          return (
            <button
              key={menu}
              type="button"
              onClick={() => onSelectMenu(menu)}
              style={{
                textAlign: "left",
                padding: "10px 12px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: active ? 700 : 500,
                background: active ? "#e8f5e9" : "transparent",
                color: active ? "#1b5e20" : "#334155",
                /* background: active ? "#2d6a4f" : "transparent",
                color: active ? "#ffffff" : "#d1fae5", */
              }}
            >
              {menu}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}