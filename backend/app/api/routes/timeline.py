from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def get_timeline():
    return {
        "stages": ["파종", "육묘", "이앙", "분얼기", "유수형성", "출수·개화", "등숙·수확"],
        "current_index": 3,
        "d_day": 72,
    }