from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def get_telemetry():
    return {
        "weather": {
            "temp": 24,
            "condition": "맑음",
            "wind": 2.3,
            "humidity": 62,
            "solar": 540,
            "forecast": [
                {"time": "12시", "temp": 25},
                {"time": "15시", "temp": 27},
                {"time": "18시", "temp": 22},
                {"time": "21시", "temp": 18},
            ],
        },
        "water": {
            "level_cm": 3.8,
            "moisture_pct": 74,
            "soil_temp": 21.5,
            "ec": 0.65,
            "ph": 6.4,
        },
    }