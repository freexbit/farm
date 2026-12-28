import { cardStyle } from "../layout/styles";

const DEFAULT_STEPS = [
  { name: "육묘", label: "Nursery", done: true },
  { name: "이앙", label: "Transplanting", done: true },
  { name: "분얼기", label: "Tillering", done: true },
  { name: "유수형성기", label: "Panicle Init.", done: true },
  { name: "출수기", label: "Heading", done: true },
  { name: "등숙기", label: "Ripening Stage", current: true, progress: "84%" },
  { name: "수학", label: "D-14", done: false },
];

function normalizeSteps(timeline) {
  if (Array.isArray(timeline) && timeline.length > 0) {
    return timeline.map((step, idx) => {
      const base = DEFAULT_STEPS[idx] ?? { name: `단계 ${idx + 1}`, label: "" };
      if (typeof step === "string") {
        return { ...base, name: step, done: idx < 5, current: idx === 5 };
      }
      return {
        ...base,
        name: step.name ?? step.stage ?? base.name,
        label: step.label ?? step.sublabel ?? base.label,
        done: Boolean(step.done ?? step.completed),
        current: Boolean(step.current),
        progress: step.progress ?? (step.current ? "84%" : undefined),
      };
    });
  }

  if (Array.isArray(timeline?.stages) && timeline.stages.length > 0) {
    const currentIdx =
      typeof timeline.current_index === "number" ? timeline.current_index : 5;
    return timeline.stages.map((name, idx) => {
      const base = DEFAULT_STEPS[idx] ?? { name, label: "" };
      return {
        ...base,
        name,
        done: idx < currentIdx,
        current: idx === currentIdx,
        progress: idx === currentIdx ? timeline.progress ?? "84%" : undefined,
      };
    });
  }

  return DEFAULT_STEPS;
}

export function GrowthTimeline({
  timeline,
  variety = "신동진",
  badgeText,
}) {
  const steps = normalizeSteps(timeline);
  const currentStep = steps.find((s) => s.current) ?? steps[Math.max(0, steps.length - 2)];
  const dDay = timeline?.d_day ?? 14;
  const badge =
    badgeText ??
    `현재: ${currentStep?.name ?? "등숙기"} (수학 에정일: 10월 종순 / D-${dDay})`;

  return (
    <section style={{ ...cardStyle, padding: "20px 24px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 22,
        }}
      >
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#0f172a" }}>
          벼 생육 단계 타임라인 (품종: {variety})
        </h2>
        <span
          style={{
            background: "#e6f6ec",
            color: "#15803d",
            fontSize: 13,
            fontWeight: 600,
            padding: "6px 12px",
            borderRadius: 8,
            whiteSpace: "nowrap",
          }}
        >
          {badge}
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "flex-start" }}>
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1;
          const nextStep = steps[idx + 1];
          const lineActive = step.done || step.current;
          const lineDashed = step.current && nextStep && !nextStep.done && !nextStep.current;

          return (
            <div
              key={`${step.name}-${idx}`}
              style={{
                display: "flex",
                alignItems: "flex-start",
                flex: isLast ? "0 0 auto" : 1,
                minWidth: 0,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: 84,
                  flexShrink: 0,
                }}
              >
                {step.current ? (
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      border: "3px solid #22a052",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#ffffff",
                      boxSizing: "border-box",
                    }}
                  >
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        background: "#22a052",
                      }}
                    />
                  </div>
                ) : step.done ? (
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      background: "#22a052",
                      color: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 16,
                      fontWeight: 700,
                    }}
                  >
                    ✓
                  </div>
                ) : (
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      border: "2px solid #cbd5e1",
                      background: "#ffffff",
                      boxSizing: "border-box",
                    }}
                  />
                )}

                <div
                  style={{
                    marginTop: 10,
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#0f172a",
                    textAlign: "center",
                  }}
                >
                  {step.name}
                </div>

                {step.label && (
                  <div
                    style={{
                      marginTop: 2,
                      fontSize: 12,
                      color: "#64748b",
                      textAlign: "center",
                    }}
                  >
                    {step.label}
                  </div>
                )}

                {step.current && step.progress && (
                  <div
                    style={{
                      marginTop: 2,
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#16a34a",
                      textAlign: "center",
                    }}
                  >
                    {step.progress}
                  </div>
                )}
              </div>

              {!isLast && (
                <div
                  style={{
                    flex: 1,
                    height: 34,
                    display: "flex",
                    alignItems: "center",
                    margin: "0 -18px",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      borderTop: lineDashed
                        ? "2px dashed #cbd5e1"
                        : `2px solid ${lineActive ? "#22a052" : "#cbd5e1"}`,
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}