// 파일구조 변경후1

import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { api } from "./api/client";

function App() {

  const MENU = [
    "대시보드",
    "필지 위성 지도",
    "생육 및 센서 모니터링",
    "수자원/물꼬 제어",
    "영농 작업 일지",
    "병해충 AI 진단",
    "기기/드론 제어",
    "설정",
  ]

  const STATUS_COLOR = {
    양호: "#2e7d32",
    보통: "#81c784",
    주의: "#fbc02d",
    물관리필요: "#0288d1",
  }

  const cardStyle = {
    background: "#fff",
    padding: 16,
    borderRadius: 12,
    border: "1px solid #e2e8e4",
  }

  const [data, setData] = useState(null)
  const [selectedPlot, setSelectedPlot] = useState(null)
  const [activeMenu, setActiveMenu] = useState("대시보드")
  const [valveAuto, setValveAuto] = useState(true);
  const [valveSaving, setValveSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((d) => {
        setData(d);
        if (Array.isArray(d.plots) && d.plots.length > 0) {
          setSelectedPlot(d.plots[Math.min(2, d.plots.length - 1)]);
        }
        //setSelectedPlot(d.plots[2]); // A-03 기본 선택
      })
  }, [])

  if (error)
    return <div style={{ padding: 24, color: "#b91c1c" }}>데이터 로드 실패: {error}</div>;

  if (!data) return <div style={{ padding: 24 }}>불러오는 중...</div>;

  // const toggleTask = (id) => {
  //   setData((prev) => ({
  //     ...prev,
  //     tasks: prev.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
  //   }));
  // }

  const toggleTask = async (id) => {
    const prevTasks = data.tasks;
    const target = prevTasks.find((t) => t.id === id);
    if (!target) return;

    const nextDone = !target.done;
    setData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, done: nextDone } : t)),
    }));

    try {
      const updated = await api.patchTask(id, nextDone);
      setData((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === id ? updated : t)),
      }));
    } catch (err) {
      setData((prev) => ({ ...prev, tasks: prevTasks }));
      setError(`작업 상태 저장 실패: ${err.message}`);
    }
  };

  const handleValveToggle = async (nextAuto) => {
    const prevAuto = valveAuto;
    setValveAuto(nextAuto);

    try {
      const result = await api.setValveAuto(nextAuto);
      if (result?.state && typeof result.state.valve_auto === "boolean") {
        setValveAuto(result.state.valve_auto);
      }
    } catch (err) {
      setValveAuto(prevAuto);
      setError(`물꼬 모드 변경 실패: ${err.message}`);
    }
  };

  const renderPage = () => {
    switch (activeMenu) {
      case "대시보드":
        return (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
              <section style={cardStyle}>
                <div style={{ fontWeight: 700, marginBottom: 12 }}>필지 위성 지도 및 생육 분석 (NDVI)</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                  {data.plots.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPlot(p)}
                      style={{
                        height: 92,
                        borderRadius: 10,
                        border: selectedPlot?.id === p.id ? "3px solid #0f172a" : "1px solid #cbd5e1",
                        background: STATUS_COLOR[p.status] || "#94a3b8",
                        color: p.status === "주의" ? "#0f172a" : "#fff",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      <div>{p.id}</div>
                      <div style={{ fontSize: 12, fontWeight: 400 }}>수위 {p.water_cm}cm</div>
                    </button>
                  ))}
                </div>
                {selectedPlot && (
                  <div
                    style={{
                      marginTop: 12,
                      padding: 12,
                      border: "1px solid #e2e8e4",
                      borderRadius: 8,
                      background: "#f8fafc",
                    }}
                  >
                    <strong>{selectedPlot.id} 필지</strong> · {selectedPlot.stage}, 수위 {selectedPlot.water_cm}cm · 상태: {selectedPlot.status}
                  </div>
                )}
              </section>

              <div style={{ display: "grid", gap: 16 }}>
                <section style={cardStyle}>
                  <div style={{ fontWeight: 700 }}>실시간 기상 및 영농 환경</div>
                  <div style={{ fontSize: 32, fontWeight: 700, marginTop: 8 }}>{data.weather.temp}°C</div>
                  <div style={{ fontSize: 13, color: "#475569" }}>
                    {data.weather.condition} · 풍속 {data.weather.wind}m/s · 습도 {data.weather.humidity}% · 일사량 {data.weather.solar}W/㎡
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 12 }}>
                    {data.weather.forecast.map((f) => (
                      <div key={f.time} style={{ textAlign: "center" }}>
                        <div>{f.time}</div>
                        <strong>{f.temp}°</strong>
                      </div>
                    ))}
                  </div>
                </section>

                <section style={cardStyle}>
                  <div style={{ fontWeight: 700, marginBottom: 10 }}>토양 및 논 물 수위 모니터링</div>
                  <div style={{ display: "flex", justifyContent: "space-around", textAlign: "center" }}>
                    <div>
                      <div style={{ fontSize: 12, color: "#64748b" }}>논 물 수위</div>
                      <div style={{ fontSize: 24, fontWeight: 700, color: "#0d9488" }}>{data.water.level_cm} cm</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 12, color: "#64748b" }}>토양 수분</div>
                      <div style={{ fontSize: 24, fontWeight: 700, color: "#16a34a" }}>{data.water.moisture_pct}%</div>
                    </div>
                  </div>
                  <div style={{ marginTop: 10, fontSize: 12, color: "#475569", textAlign: "center" }}>
                    토양 온도 {data.water.soil_temp}°C · EC {data.water.ec} dS/m · pH {data.water.ph}
                  </div>
                </section>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 16 }}>
              <section style={cardStyle}>
                <div style={{ fontWeight: 700, marginBottom: 12 }}>
                  벼 생육 단계 타임라인 (품종: {data.variety}) · D-{data.growth.d_day}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  {data.growth.stages.map((s, idx) => {
                    const done = idx <= data.growth.current_index;
                    return (
                      <div key={s} style={{ textAlign: "center", fontSize: 12 }}>
                        <div
                          style={{
                            width: 28,
                            height: 28,
                            lineHeight: "28px",
                            borderRadius: "50%",
                            margin: "0 auto 6px",
                            background: done ? "#16a34a" : "#e2e8e4",
                            color: done ? "#fff" : "#64748b",
                            fontWeight: 700,
                          }}
                        >
                          {done ? "✓" : ""}
                        </div>
                        <div>{s}</div>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section style={cardStyle}>
                <div style={{ fontWeight: 700, marginBottom: 10 }}>오늘의 영농 작업 체크리스트</div>
                {data.tasks.map((t) => (
                  <label
                    key={t.id}
                    style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8, fontSize: 13, cursor: "pointer" }}
                  >
                    <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} />
                    <span style={{ textDecoration: t.done ? "line-through" : "none", color: t.done ? "#64748b" : "#0f172a" }}>
                      {t.text}
                    </span>
                  </label>
                ))}
              </section>
            </div>
          </>
        );

      case "필지 위성 지도":
        return (
          <section style={cardStyle}>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>필지 위성 지도 및 NDVI 현황</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              {data.plots.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setSelectedPlot(p)}
                  style={{
                    padding: 16,
                    borderRadius: 10,
                    background: STATUS_COLOR[p.status] || "#94a3b8",
                    color: p.status === "주의" ? "#0f172a" : "#fff",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{p.id}</div>
                  <div>생육: {p.stage}</div>
                  <div>수위: {p.water_cm} cm</div>
                  <div>상태: {p.status}</div>
                </div>
              ))}
            </div>
          </section>
        );

      case "생육 및 센서 모니터링":
        return (
          <section style={cardStyle}>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>필지별 센서 및 환경 지표</div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
              <thead>
                <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
                  <th style={{ padding: 10 }}>필지</th>
                  <th style={{ padding: 10 }}>생육 단계</th>
                  <th style={{ padding: 10 }}>수위(cm)</th>
                  <th style={{ padding: 10 }}>토양 수분(%)</th>
                  <th style={{ padding: 10 }}>EC / pH</th>
                  <th style={{ padding: 10 }}>상태</th>
                </tr>
              </thead>
              <tbody>
                {data.plots.map((p) => (
                  <tr key={p.id} style={{ borderBottom: "1px solid #e2e8e4" }}>
                    <td style={{ padding: 10, fontWeight: 700 }}>{p.id}</td>
                    <td style={{ padding: 10 }}>{p.stage}</td>
                    <td style={{ padding: 10 }}>{p.water_cm}</td>
                    <td style={{ padding: 10 }}>{data.water.moisture_pct}</td>
                    <td style={{ padding: 10 }}>
                      {data.water.ec} / {data.water.ph}
                    </td>
                    <td style={{ padding: 10 }}>{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        );

      case "수자원/물꼬 제어":
        return (
          <section style={cardStyle}>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>자동 물꼬 및 수자원 제어</div>
            <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              {/* <input type="checkbox" checked={valveAuto} onChange={(e) => setValveAuto(e.target.checked)} />
              <span>전체 자동 수위 조절 모드 ({valveAuto ? "ON" : "OFF"})</span> */}
              <input
                type="checkbox"
                checked={valveAuto}
                disabled={valveSaving}
                onChange={(e) => handleValveToggle(e.target.checked)}
              />
              <span>
                전체 자동 수위 조절 모드 ({valveAuto ? "ON" : "OFF"})
                {valveSaving ? " · 반영 중..." : ""}
              </span>
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              {data.plots.map((p) => (
                <div key={p.id} style={{ padding: 12, border: "1px solid #cbd5e1", borderRadius: 8 }}>
                  <strong>{p.id}</strong>
                  <div style={{ fontSize: 13, margin: "6px 0" }}>현재 수위: {p.water_cm} cm</div>
                  <div style={{ fontSize: 12, color: p.water_cm < 3.5 ? "#0288d1" : "#15803d" }}>
                    {p.water_cm < 3.5 ? "급수 권장" : "적정 수위 유지"}
                  </div>
                </div>
              ))}
            </div>
          </section>
        );

      case "영농 작업 일지":
        return (
          <section style={cardStyle}>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>영농 작업 일지 및 체크리스트</div>
            {data.tasks.map((t) => (
              <label
                key={t.id}
                style={{ display: "flex", gap: 8, alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f1f5f9", cursor: "pointer" }}
              >
                <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} />
                <span style={{ textDecoration: t.done ? "line-through" : "none", color: t.done ? "#64748b" : "#0f172a" }}>
                  {t.text}
                </span>
              </label>
            ))}
          </section>
        );

      case "병해충 AI 진단":
        return (
          <section style={cardStyle}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>병해충 AI 진단 (Mock)</div>
            <p style={{ fontSize: 14, color: "#475569" }}>
              최근 드론 예찰 기준 도열병·잎집무늬마름병 이상 징후 없음 (정상 6개 필지).
            </p>
          </section>
        );

      case "기기/드론 제어":
        return (
          <section style={cardStyle}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>연동 기기 및 드론 상태 (Mock)</div>
            <ul style={{ fontSize: 14, lineHeight: 1.9, paddingLeft: 18 }}>
              <li>수위 센서 노드 (A~C 구역): 온라인</li>
              <li>자동 물꼬 밸브 컨트롤러: 대기 중</li>
              <li>예찰 드론 (DJI Agras Mock): 배터리 92%</li>
            </ul>
          </section>
        );

      case "설정":
        return (
          <section style={cardStyle}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>시스템 설정</div>
            <div style={{ fontSize: 14, lineHeight: 1.8 }}>
              <div>농장명: {data.farm}</div>
              <div>대표 품종: {data.variety}</div>
              <div>데이터 모드: Mock (/api/dashboard)</div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f4f7f5", fontFamily: "sans-serif" }}>
      <aside style={{ width: 220, background: "#fff", borderRight: "1px solid #e2e8e4", padding: 16 }}>
        <div style={{ fontWeight: 700, fontSize: 18, color: "#1b5e20", marginBottom: 20 }}>스마트 벼 농사</div>
        {MENU.map((m) => (
          <button
            key={m}
            onClick={() => setActiveMenu(m)}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: "10px 12px",
              marginBottom: 4,
              border: 0,
              borderRadius: 8,
              cursor: "pointer",
              background: activeMenu === m ? "#e8f5e9" : "transparent",
              color: activeMenu === m ? "#1b5e20" : "#334155",
              fontWeight: activeMenu === m ? 700 : 400,
            }}
          >
            {m}
          </button>
        ))}
      </aside>

      <main style={{ flex: 1, padding: 20, display: "grid", gap: 16, alignContent: "start" }}>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            background: "#fff",
            padding: "12px 18px",
            borderRadius: 12,
          }}
        >
          <div>
            <strong>{activeMenu}</strong>
            <div style={{ fontSize: 12, color: "#64748b" }}>{data.farm}</div>
          </div>
          <div style={{ fontSize: 13, color: "#15803d" }}>● 시스템 정상 작동 중</div>
        </header>

        {renderPage()}
      </main>
    </div>
  );

}

export default App
