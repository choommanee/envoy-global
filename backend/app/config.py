from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql+psycopg://postgres:postgres@db:5432/app"
    redis_url: str = "redis://redis:6379/0"
    cors_origins: str = "http://localhost:3000"


settings = Settings()
