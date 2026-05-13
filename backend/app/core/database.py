from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import DeclarativeBase
from app.core.config import settings

def _build_url(raw: str) -> str:
    # Render, postgresql:// veya postgres:// formatında verir; asyncpg için düzelt
    url = raw.replace("postgres://", "postgresql+asyncpg://", 1)
    url = url.replace("postgresql://", "postgresql+asyncpg://", 1)
    return url

_db_url = _build_url(settings.database_url)

# Render iç hostları (dpg-...) "render.com" içermez; SSL'i her zaman dene
_ssl = {"ssl": "require"} if "localhost" not in _db_url and "127.0.0.1" not in _db_url else {}
engine = create_async_engine(_db_url, echo=False, connect_args=_ssl)
AsyncSessionLocal = async_sessionmaker(engine, expire_on_commit=False)

class Base(DeclarativeBase):
    pass

async def init_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

async def get_db():
    async with AsyncSessionLocal() as session:
        yield session
