import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv

# --- Load the .env file from backend directory ---
load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))

# --- Get the DATABASE_URL from .env ---
DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    raise RuntimeError(
        "❌ DATABASE_URL not found. Make sure backend/.env exists and contains your Neon connection string."
    )

# --- Create SQLAlchemy engine and session ---
engine = create_engine(DATABASE_URL, pool_pre_ping=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# --- Dependency for FastAPI routes ---
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
