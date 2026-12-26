from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()

TASKS_DB = [
    {"id": 1, "text": "B-1 필지 물꼬 개방 및 수위 4cm 유지", "done": False},
    {"id": 2, "text": "C-1 필지 잎색 및 병해충 육안 점검", "done": False},
    {"id": 3, "text": "오전 기상 및 토양 EC 로그 확인", "done": True},
]


class TaskTogglePayload(BaseModel):
    done: bool


@router.get("/")
def get_tasks():
    return TASKS_DB


@router.patch("/{task_id}")
def update_task(task_id: int, payload: TaskTogglePayload):
    for task in TASKS_DB:
        if task["id"] == task_id:
            task["done"] = payload.done
            return task
    raise HTTPException(status_code=404, detail="Task not found")