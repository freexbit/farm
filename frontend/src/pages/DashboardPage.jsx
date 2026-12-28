import { cardStyle } from "../components/layout/styles";
import { ParcelsMapPage } from "./ParcelsMapPage";
import { SensorsPage } from "./SensorsPage";
import { WaterControlPage } from "./WaterControlPage";
import { WorkLogsPage } from "./WorkLogsPage";

const DEFAULT_STAGES = ["파종", "육묘", "이앙", "분얼기", "유수형성", "출수·개화", "등숙·수확"];

export function DashboardPage({
  data,
  selectedPlot,
  onSelectPlot,
  valveAuto,
  valveSaving,
  onToggleValve,
  onToggleTask,
}) {
  const plots = data?.plots ?? [];
  const weather = data?.weather ?? {};
  const water = data?.water ?? {};
  const growth = 
        Array.isArray(data?.growth) && data.growth.length > 0
        ? data.growth.map((item, i) =>
            typeof item === "string"
              ? { name: item, done: i < 4 }
              : { name: item.name ?? item.stage ?? DEFAULT_STAGES[i], done: Boolean(item.done ?? item.completed ?? i < 4) }
          )
        : DEFAULT_STAGES.map((name, i) => ({ name, done: i < 4 }));
  const tasks = data?.tasks ?? [];
  const variety = data?.variety ?? "신동진";
  const dday = data?.dday ?? "D-72";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.65fr 1fr", gap: 16 }}>
      {/* 좌측 열 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <ParcelsMapPage
          plots={plots}
          selectedPlot={selectedPlot}
          onSelectPlot={onSelectPlot}
        />

        <WaterControlPage
          valveAuto={valveAuto}
          valveSaving={valveSaving}
          onToggleValve={onToggleValve}
        />

        <section style={cardStyle}>
          <h2 style={{ margin: "0 0 12px", fontSize: 16 }}>
            벼 생육 단계 타임라인 (품종: {variety}) · {dday}
          </h2>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
            {growth.map((step, idx) => (
              <div key={`${step.name}-${idx}`} style={{ textAlign: "center", flex: 1 }}>
                <div
                  style={{
                    width: 30,
                    height: 30,
                    lineHeight: "30px",
                    borderRadius: "50%",
                    margin: "0 auto 6px",
                    background: step.done ? "#16a34a" : "#e2e8f0",
                    color: step.done ? "#ffffff" : "#64748b",
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  {step.done ? "✓" : ""}
                </div>
                <div style={{ fontSize: 12, color: "#334155" }}>{step.name}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 우측 열 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <SensorsPage weather={weather} water={water} />
        <WorkLogsPage tasks={tasks} onToggleTask={onToggleTask} />
      </div>
    </div>
  );
}