import { Sidebar } from "./Sidebar";
import { TopHeader } from "./TopHeader";
import { shellStyle } from "./styles";

export function AppShell({
  menus,
  activeMenu,
  onSelectMenu,
  farmName,
  statusText,
  timestamp,
  userName,
  userRole,
  searchQuery,
  onSearchChange,
  onRefresh,
  loading,
  error,
  onClearError,
  children,
//   menus,
//   activeMenu,
//   onSelectMenu,
//   farmName,
//   valveAuto,
//   onRefresh,
//   loading,
//   error,
//   onClearError,
//   children,
}) {
  return (
    <div style={shellStyle}>
      <Sidebar
        menus={menus}
        activeMenu={activeMenu}
        onSelectMenu={onSelectMenu}
      />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopHeader
          farmName={farmName}
          statusText={statusText}
          timestamp={timestamp}
          userName={userName}
          userRole={userRole}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          onRefresh={onRefresh}
          loading={loading}
        />

        {error && (
          <div
            role="alert"
            style={{
              margin: "12px 20px 0",
              padding: "10px 14px",
              borderRadius: 8,
              background: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#991b1b",
              fontSize: 13,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={onClearError}
              style={{ border: "none", background: "transparent", color: "#991b1b", cursor: "pointer" }}
            >
              닫기
            </button>
          </div>
        )}

        <main style={{ padding: 20, flex: 1 }}>{children}</main>
      </div>
    </div>
  );
}