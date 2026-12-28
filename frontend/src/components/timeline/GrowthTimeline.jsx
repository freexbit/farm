export function GrowthTimeline({ timeline = [] }) {
  const steps = Array.isArray(timeline) ? timeline : [];

  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
      {steps.map((step) => (
        <div key={step.name} style={{ textAlign: "center", flex: 1 }}>
          <div
            style={{
              width: 28,
              height: 28,
              lineHeight: "28px",
              borderRadius: "50%",
              margin: "0 auto 6px",
              background: step.done ? "#16a34a" : "#e2e8f0",
              color: step.done ? "#ffffff" : "#64748b",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {step.done ? "✓" : "•"}
          </div>
          <div style={{ fontSize: 12 }}>{step.name}</div>
        </div>
      ))}
    </div>
  );
}