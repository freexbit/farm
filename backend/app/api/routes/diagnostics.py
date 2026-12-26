from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def get_diagnostics():
    return {"status": "normal", "summary": "이상 징후 없음"}