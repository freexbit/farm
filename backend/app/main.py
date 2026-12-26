from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.api.routes import (
    alerts,
    commands,
    diagnostics,
    parcels,
    tasks,
    telemetry,
    timeline,
)

app = FastAPI(title="벼 스마트팜 통합 관리 시스템")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API 라우터 등록 (각 라우터 모듈에 APIRouter `router` 정의 전제)
app.include_router(parcels.router, prefix="/api/parcels", tags=["parcels"])
app.include_router(telemetry.router, prefix="/api/telemetry", tags=["telemetry"])
app.include_router(timeline.router, prefix="/api/timeline", tags=["timeline"])
app.include_router(tasks.router, prefix="/api/tasks", tags=["tasks"])
app.include_router(commands.router, prefix="/api/commands", tags=["commands"])
app.include_router(alerts.router, prefix="/api/alerts", tags=["alerts"])
app.include_router(diagnostics.router, prefix="/api/diagnostics", tags=["diagnostics"])


@app.get("/api/health")
def health_check():
    return {"status": "ok"}

@app.get("/api/dashboard")
def get_dashboard():
    telemetry_data = telemetry.get_telemetry()
    return {
        "farm": "평택 해모이 농장 · 제1지구 (A-D 구역)",
        "variety": "신동진",
        "plots": parcels.get_parcels(),
        "weather": telemetry_data["weather"],
        "water": telemetry_data["water"],
        "growth": timeline.get_timeline(),
        "tasks": tasks.get_tasks(),
    }

BASE_DIR = Path(__file__).resolve().parents[2]
DIST_DIR = BASE_DIR / "frontend" / "dist"

if DIST_DIR.exists():
    assets_dir = DIST_DIR / "assets"
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/{full_path:path}")
    def serve_spa(full_path: str):
        if full_path.startswith("api/"):
            return FileResponse(DIST_DIR / "index.html", status_code=404)

        file_path = DIST_DIR / full_path
        if full_path and file_path.is_file():
            return FileResponse(file_path)
        return FileResponse(DIST_DIR / "index.html")



# @app.get("/api/dashboard")
# def get_dashboard():
#     return {
#         "farm": "평택 해모이 농장 · 제1지구 (A-D 구역)",
#         "variety": "신동진",
#         "weather": {
#             "temp": 24.5,
#             "condition": "맑음",
#             "wind": 1.8,
#             "humidity": 62,
#             "rain_prob": 10,
#             "solar": 420,
#             "forecast": [
#                 {"time": "12:00", "temp": 25},
#                 {"time": "15:00", "temp": 26},
#                 {"time": "18:00", "temp": 21},
#                 {"time": "21:00", "temp": 18},
#             ],
#         },
#         "water": {
#             "level_cm": 4.8,
#             "moisture_pct": 63.2,
#             "soil_temp": 19.8,
#             "ec": 1.2,
#             "ph": 6.3,
#         },
#         "growth": {
#             "stages": ["육묘", "이앙", "분얼기", "유수형성기", "출수기", "등숙기", "수확"],
#             "current_index": 5,
#             "progress": 84,
#             "d_day": 14,
#         },
#         "plots": [
#             {"id": "A-01", "status": "양호", "water_cm": 4.6, "stage": "등숙기"},
#             {"id": "A-02", "status": "양호", "water_cm": 4.7, "stage": "등숙기"},
#             {"id": "A-03", "status": "양호", "water_cm": 4.8, "stage": "등숙기"},
#             {"id": "B-01", "status": "보통", "water_cm": 4.1, "stage": "등숙기"},
#             {"id": "B-02", "status": "주의", "water_cm": 3.1, "stage": "등숙기"},
#             {"id": "C-01", "status": "물관리필요", "water_cm": 2.2, "stage": "등숙기"},
#         ],
#         "tasks": [
#             {"id": 1, "text": "A-03 필지 자동 물꼬 수위 조절 완료 (08:30)", "done": True},
#             {"id": 2, "text": "드론 병해충 예찰 데이터 분석 완료 (10:15)", "done": True},
#             {"id": 3, "text": "B-02 필지 배수 상태 현장 점검", "done": False},
#             {"id": 4, "text": "저녁 관수 밸브 자동 제어 스케줄 확인", "done": False},
#             {"id": 5, "text": "생육 일지 및 일일 보고서 승인", "done": False},
#         ],
#     }

# dist_dir = Path(__file__).resolve().parent.parent / "frontend" / "dist"
# if dist_dir.exists():
#     assets_dir = dist_dir / "assets"
#     if assets_dir.exists():
#         app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

#     @app.get("/{full_path:path}")
#     def serve_spa(full_path: str):
#         file_path = dist_dir / full_path
#         if full_path and file_path.is_file():
#             return FileResponse(file_path)
#         return FileResponse(dist_dir / "index.html")
