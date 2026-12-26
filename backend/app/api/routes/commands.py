from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

STATE = {"valve_auto": True}
COMMAND_LOGS = []


class ValveCommandPayload(BaseModel):
    valve_auto: bool


@router.get("/")
def list_commands():
    return {"state": STATE, "logs": COMMAND_LOGS}


@router.post("/valve")
def set_valve_mode(payload: ValveCommandPayload):
    STATE["valve_auto"] = payload.valve_auto
    entry = {"target": "valve_auto", "value": payload.valve_auto}
    COMMAND_LOGS.append(entry)
    return {"state": STATE, "executed": entry}