from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from .database import get_db, Base, engine
from . import models, schemas

app = FastAPI(title="SIH25 Backend")

# Auto-create tables for development
Base.metadata.create_all(bind=engine)

@app.post("/api/save_chat", response_model=schemas.ChatRead)
def save_chat(data: schemas.ChatCreate, db: Session = Depends(get_db)):
    chat = models.Chat(message=data.message, response=data.response)
    db.add(chat)
    db.commit()
    db.refresh(chat)
    return chat
