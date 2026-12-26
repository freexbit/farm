from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def get_parcels():
    return [
        {"id": "A-1", "stage": "분얼기", "water_cm": 4.2, "status": "양호"},
        {"id": "A-2", "stage": "분얼기", "water_cm": 3.8, "status": "보통"},
        {"id": "B-1", "stage": "분얼기", "water_cm": 2.9, "status": "물관리필요"},
        {"id": "B-2", "stage": "분얼기", "water_cm": 4.5, "status": "양호"},
        {"id": "C-1", "stage": "분얼기", "water_cm": 3.1, "status": "주의"},
        {"id": "C-2", "stage": "분얼기", "water_cm": 4.0, "status": "양호"},
    ]