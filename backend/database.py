from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os

# Database URL - Supabase PostgreSQL veya SQLite for development
# Supabase connection string format: postgresql://user:password@host:port/database
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./kampusthen.db")

# Supabase için connection string'i düzelt (postgres:// -> postgresql://)
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)

# Engine oluştur
if "sqlite" in DATABASE_URL:
    engine = create_engine(
        DATABASE_URL,
        connect_args={"check_same_thread": False},
        echo=False
    )
else:
    # PostgreSQL için (Supabase)
    # SSL mode için connect_args ekle
    connect_args = {}
    if "sslmode" in DATABASE_URL:
        # SQLAlchemy URL'den sslmode parametresini otomatik olarak handle eder
        pass
    
    engine = create_engine(
        DATABASE_URL,
        pool_pre_ping=True,  # Connection health check
        pool_size=5,
        max_overflow=10,
        echo=False,
        connect_args=connect_args
    )

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

