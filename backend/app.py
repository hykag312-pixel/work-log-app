from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List

app = FastAPI(title="Work Log API")

users = [
    {"id": 1, "name": "홍길동", "role": "admin"},
    {"id": 2, "name": "김철수", "role": "member"},
]

logs = [
    {"id": 1, "user": "홍길동", "date": "2026-08-05", "title": "업무 일지 예시", "content": "프로젝트 기획 회의 진행"},
    {"id": 2, "user": "김철수", "date": "2026-08-05", "title": "진행 상황 보고", "content": "모듈 테스트 완료"},
]

class LoginRequest(BaseModel):
    name: str

class LogCreateRequest(BaseModel):
    user: str
    date: str
    title: str
    content: str

@app.get('/health')
def health_check():
    return {"status": "ok"}

@app.post('/login')
def login(request: LoginRequest):
    matched = [user for user in users if user['name'] == request.name]
    if not matched:
        raise HTTPException(status_code=404, detail='user not found')
    return {"message": "login ok", "user": matched[0]}

@app.get('/users')
def list_users():
    return {"items": users}

@app.get('/logs')
def list_logs():
    return {"items": logs}

@app.post('/logs')
def create_log(request: LogCreateRequest):
    new_log = {
        "id": len(logs) + 1,
        "user": request.user,
        "date": request.date,
        "title": request.title,
        "content": request.content,
    }
    logs.append(new_log)
    return {"message": "created", "item": new_log}
