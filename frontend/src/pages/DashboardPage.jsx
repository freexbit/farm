import { cardStyle } from "../components/layout/styles";
import { ParcelsMapPage } from "./ParcelsMapPage";
import { SensorsPage } from "./SensorsPage";
import { WaterControlPage } from "./WaterControlPage";
import { WorkLogsPage } from "./WorkLogsPage";
import { WeatherCard } from "../components/sensors/WeatherCard";
import { WaterSoilCard } from "../components/sensors/WaterSoilCard";
import { GrowthTimeline } from "../components/timeline/GrowthTimeline";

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
  const tasks = data?.tasks ?? [];
  const variety = data?.variety ?? "신동진";
  const dDay = data?.timeline?.d_day ?? data?.d_day ?? 72;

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
          <div style={{ fontWeight: 700, marginBottom: 12, textAlign: "center" }}>
            벼 생육 단계 타임라인 (품종: {variety}) · D-{dDay}
          </div>
          <GrowthTimeline timeline={data?.timeline ?? data?.growth} />
        </section>
      </div>

      {/* 우측 열 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <WeatherCard weather="{data?.weather}"/>
        <WaterSoilCard water="{data?.water}"/>
        {/* <SensorsPage weather={weather} water={water} /> */}
        <WorkLogsPage tasks={tasks} onToggleTask={onToggleTask} />
      </div>
    </div>
  );
}