from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import DeclarativeBase
from app.core.config import settings

# Render'ın managed PostgreSQL'i SSL gerektirir; asyncpg connect_args ile sağlanır
_ssl = {"ssl": "require"} if "render.com" in settings.database_url else {}
engine = create_async_engine(settings.database_url, echo=False, connect_args=_ssl)
AsyncSessionLocal = async_sessionmaker(engine, expire_on_commit=False)

class Base(DeclarativeBase):
    pass

async def init_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

async def get_db():
    async with AsyncSessionLocal() as session:
        yield session
