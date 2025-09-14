# SIH25 Backend

## Setup
1. Copy `.env.example` to `.env` and set your Neon Postgres `DATABASE_URL`.
2. Install requirements: `pip install -r requirements.txt`
3. Run migrations: `alembic upgrade head`
4. Start server: `uvicorn app.main:app --reload`
