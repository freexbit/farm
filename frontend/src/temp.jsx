    <div style={{ display: "flex", minHeight: "100vh", background: "#f4f7f5", fontFamily: "sans-serif" }}>
      {/* 좌측 사이드바 */}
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

      {/* 메인 영역 */}
      <main style={{ flex: 1, padding: 20, display: "grid", gap: 16 }}>
        <header style={{ display: "flex", justifyContent: "space-between", background: "#fff", padding: "12px 18px", borderRadius: 12 }}>
          <div>
            <strong>벼 스마트팜 통합 관리 시스템</strong>
            <div style={{ fontSize: 12, color: "#64748b" }}>{data.farm}</div>
          </div>
          <div style={{ fontSize: 13, color: "#15803d" }}>● 시스템 정상 작동 중</div>
        </header>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
          {/* 필지 맵(그리드 Mock) */}
          <section style={{ background: "#fff", padding: 16, borderRadius: 12 }}>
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
              <div style={{ marginTop: 12, padding: 12, border: "1px solid #e2e8e4", borderRadius: 8, background: "#f8fafc" }}>
                <strong>{selectedPlot.id} 필지</strong> · {selectedPlot.stage}, 수위 {selectedPlot.water_cm}cm · 상태: {selectedPlot.status}
              </div>
            )}
          </section>

          {/* 우측 기상 + 수위/수분 */}
          <div style={{ display: "grid", gap: 16 }}>
            <section style={{ background: "#fff", padding: 16, borderRadius: 12 }}>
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

            <section style={{ background: "#fff", padding: 16, borderRadius: 12 }}>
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

        {/* 하단 생육 타임라인 + 체크리스트 */}
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 16 }}>
          <section style={{ background: "#fff", padding: 16, borderRadius: 12 }}>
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

          <section style={{ background: "#fff", padding: 16, borderRadius: 12 }}>
            <div style={{ fontWeight: 700, marginBottom: 10 }}>오늘의 영농 작업 체크리스트</div>
            {data.tasks.map((t) => (
              <label key={t.id} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8, fontSize: 13, cursor: "pointer" }}>
                <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} />
                <span style={{ textDecoration: t.done ? "line-through" : "none", color: t.done ? "#64748b" : "#0f172a" }}>
                  {t.text}
                </span>
              </label>
            ))}
          </section>
        </div>
      </main>
    </div>