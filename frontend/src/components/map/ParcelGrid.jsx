const FALLBACK_PARCELS = [
  { id: "A-1", stage: "분얼기", water_level_cm: 4.2, status: "양호", color: "#2e7d32" },
  { id: "A-2", stage: "분얼기", water_level_cm: 3.8, status: "보통", color: "#81c784" },
  { id: "B-1", stage: "분얼기", water_level_cm: 2.9, status: "물관리필요", color: "#0288d1" },
  { id: "B-2", stage: "분얼기", water_level_cm: 4.5, status: "양호", color: "#2e7d32" },
  { id: "C-1", stage: "분얼기", water_level_cm: 3.1, status: "주의", color: "#fbc02d" },
  { id: "C-2", stage: "분얼기", water_level_cm: 4.0, status: "양호", color: "#2e7d32" },
];

export function ParcelGrid({ parcels = [], selectedParcel, onSelectParcel }) {
  const items = Array.isArray(parcels) ? parcels : FALLBACK_PARCELS;
  const activeParcel = items.find((p) => p.id === selectedParcel) ?? items[0] ?? null;

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
        {items.map((p) => {
          const selected = p.id === activeParcel?.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectParcel?.(p.id)}
              style={{
                padding: 14,
                borderRadius: 10,
                border: selected ? "2px solid #0f172a" : "1px solid #cbd5e1",
                background: p.color ?? "#dcfce7",
                color: "#ffffff",
                cursor: "pointer",
                textAlign: "center",
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 15 }}>{p.id}</div>
              <div style={{ fontSize: 12, marginTop: 4 }}>수위 {p.water_level_cm}cm</div>
            </button>
          );
        })}
      </div>

      {activeParcel && (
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
          <strong>{activeParcel.id} 필지</strong> · {activeParcel.stage ?? "분얼기"} · 수위{" "}
          {activeParcel.water_level_cm}cm · 상태: {activeParcel.status}
        </div>
      )}
    </>
  );
}