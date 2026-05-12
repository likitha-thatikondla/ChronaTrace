from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    # App Info
    APP_NAME: str = "CHRONATRACE"
    DEBUG: bool = False
    
    # Server Config
    PORT: int = 8000
    HOST: str = "0.0.0.0"
    CORS_ORIGINS: str = "http://localhost:3000"
    
    # Database
    DATABASE_URL: str = "sqlite+aiosqlite:///./data/chronatrace.db"
    
    # Intelligence API (Featherless AI)
    FEATHERLESS_API_KEY: Optional[str] = None
    FEATHERLESS_BASE_URL: str = "https://api.featherless.ai/v1"
    MODEL_NAME: str = "meta-llama/Meta-Llama-3-8B-Instruct"
    
    # Storage Paths
    # We unify these to use a single data root for easier management
    DATA_ROOT: str = "./data"
    UPLOAD_DIR: str = "./data/uploads"
    CACHE_DIR: str = "./data/cache"
    CHROMA_DB_DIR: str = "./data/chroma"
    
    # Security
    SECRET_KEY: str = "changeme_in_production"
    
    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = True

settings = Settings()
