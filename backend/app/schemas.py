from pydantic import BaseModel
from datetime import datetime

class ChatCreate(BaseModel):
    message: str
    response: str

class ChatRead(BaseModel):
    id: int
    message: str
    response: str
    created_at: datetime

    class Config:
        orm_mode = True
