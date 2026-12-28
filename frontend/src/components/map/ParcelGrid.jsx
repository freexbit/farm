const STATUS_COLOR = {
  양호: "#2e7d32",
  보통: "#81c784",
  물관리필요: "#0288d1",
  주의: "#fbc02d",
  위험: "#dc2626",
};

const getWater = (p) =>
  p?.water_cm ?? p?.water_level_cm ?? p?.waterLevel ?? p?.level_cm ?? "-";

export function ParcelGrid({ parcels = [], selectedParcel, onSelectParcel }) {
  const items = Array.isArray(parcels) ? parcels : [];

  if (items.length === 0) {
    return (
      <div
        style={{
          padding: 28,
          borderRadius: 10,
          border: "1px dashed #cbd5e1",
          background: "#f8fafc",
          color: "#64748b",
          textAlign: "center",
          fontSize: 14,
        }}
      >
        표시할 필지 데이터가 없습니다.
      </div>
    );
  }

  const selectedId = typeof selectedParcel === "string" ? selectedParcel : selectedParcel?.id;
  const active = items.find((p) => p.id === selectedId) ?? items[0];

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
        {items.map((p) => {
          const selected = p.id === active?.id;
          const status = p.status ?? "양호";
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectParcel?.(p.id)}
              style={{
                boxSizing: "border-box",
                height: 92,
                padding: 14,
                borderRadius: 10,
                border: "1px solid #cbd5e1",
                boxShadow: selected ? "inset 0 0 0 3px #0f172a" : "none",
                background: p.color ?? STATUS_COLOR[status] ?? "#94a3b8",
                color: status === "주의" ? "#0f172a" : "#ffffff",
                fontWeight: 700,
                cursor: "pointer",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 15 }}>{p.id}</div>
              <div style={{ fontSize: 12, fontWeight: 400, marginTop: 4 }}>
                수위 {getWater(p)}cm
              </div>
            </button>
          );
        })}
      </div>

      {active && (
        <div
          style={{
            marginTop: 12,
            padding: 12,
            borderRadius: 8,
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            fontSize: 13,
            textAlign: "center",
          }}
        >
          <strong>{active.id} 필지</strong> · {active.stage ?? "분얼기"}, 수위{" "}
          {getWater(active)}cm · 상태: {active.status ?? "양호"}
        </div>
      )}
    </>
  );
}