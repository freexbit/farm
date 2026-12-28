import { useCallback, useEffect, useState } from "react";
import { AppShell } from "./components/layout/AppShell";
import { DashboardPage } from "./pages/DashboardPage";
import { ParcelsMapPage } from "./pages/ParcelsMapPage";
import { SensorsPage } from "./pages/SensorsPage";
import { WaterControlPage } from "./pages/WaterControlPage";
import { WorkLogsPage } from "./pages/WorkLogsPage";
import { PestDiagnosisPage } from "./pages/PestDiagnosisPage";
import { DevicesDronePage } from "./pages/DevicesDronePage";
import { SettingsPage } from "./pages/SettingsPage";
import { fetchDashboard, toggleTask, updateValve } from "./api/client";

const MENUS = [
  "대시보드",
  "필지 위성 지도",
  "생육 및 센서 모니터링",
  "수자원/물꼬 제어",
  "영농 작업 일지",
  "병해충 AI 진단",
  "기기/드론 제어",
  "설정",
];

export default function App() {
  const [activeMenu, setActiveMenu] = useState(MENUS[0]);
  const [data, setData] = useState(null);
  const [selectedPlot, setSelectedPlot] = useState("A-1");
  const [valveAuto, setValveAuto] = useState(false);
  const [valveSaving, setValveSaving] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const json = await fetchDashboard();
      setData(json);
      // const res = await fetch("/api/dashboard");
      // if (!res.ok) throw new Error(`조회 실패 (${res.status})`);
      // const json = await res.json();
      // setData(json);
      if (typeof json.valve_auto === "boolean") {
        setValveAuto(json.valve_auto);
      }
    } catch (e) {
      setError(e.message || "대시보드 조회 실패");
      // setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleToggleValve = async () => {
    const prev = valveAuto;
    setValveAuto(!prev);
    setValveSaving(true);
    setError("");
    try {
      // 기존 client.js의 POST /valve 호출로 연결
      await updateValve(!prev);
      await loadDashboard();
    } catch (e) {
      setValveAuto(prev);
      setError("물꼬 제어 동기화 실패");
    } finally {
      setValveSaving(false);
    }
  };

  const handleToggleTask = async (taskId) => {
    // 기존 client.js의 PATCH /tasks 호출로 연결
    // await toggleTask(taskId);
    // await loadDashboard();
    const tasks = Array.isArray(data?.tasks) ? data.tasks : [];
    const target = tasks.find((t) => t.id === taskId);
    if (!target) return;

    const prevDone = Boolean(target.done);
    const nextDone = !prevDone;

    setData((prev) =>
      prev
        ? {
            ...prev,
            tasks: prev.tasks.map((t) =>
              t.id === taskId ? { ...t, done: nextDone } : t
            ),
          }
        : prev
    );
    setError("");

    try {
      await toggleTask(taskId, nextDone);
      await loadDashboard();
    } catch (e) {
      setData((prev) =>
        prev
          ? {
              ...prev,
              tasks: prev.tasks.map((t) =>
                t.id === taskId ? { ...t, done: prevDone } : t
              ),
            }
          : prev
      );
      setError(e.message || "체크리스트 동기화 실패");
    }
  };

  const renderPage = () => {
    switch (activeMenu) {
      case "필지 위성 지도":
        return (
          <ParcelsMapPage
            plots={data?.plots}
            selectedPlot={selectedPlot}
            onSelectPlot={setSelectedPlot}
          />
        );
      case "생육 및 센서 모니터링":
        return <SensorsPage plots={data?.plots} weather={data?.weather} water={data?.water} />;
      case "수자원/물꼬 제어":
        return (
          <WaterControlPage
            valveAuto={valveAuto}
            valveSaving={valveSaving}
            onToggleValve={handleToggleValve}
          />
        );
      case "영농 작업 일지":
        return <WorkLogsPage tasks={data?.tasks} onToggleTask={handleToggleTask} />;
      case "병해충 AI 진단":
        return <PestDiagnosisPage />;
      case "기기/드론 제어":
        return <DevicesDronePage />;
      case "설정":
        return <SettingsPage onRefresh={loadDashboard} loading={loading} />;
      case "대시보드":
      default:
        return (
          <DashboardPage
            data={data}
            selectedPlot={selectedPlot}
            onSelectPlot={setSelectedPlot}
            valveAuto={valveAuto}
            valveSaving={valveSaving}
            onToggleValve={handleToggleValve}
            onToggleTask={handleToggleTask}
          />
        );
    }
  };

  return (
    <AppShell
      menus={MENUS}
      activeMenu={activeMenu}
      onSelectMenu={setActiveMenu}
      farmName={data?.farm ?? "평택 해모이 농장 · 제1지구 (A-D 구역)"}
      onRefresh={loadDashboard}
      loading={loading}
      error={error}
      onClearError={() => setError("")}
    >
      {renderPage()}
    </AppShell>
  );
}