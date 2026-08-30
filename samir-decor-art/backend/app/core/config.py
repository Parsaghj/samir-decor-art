from pydantic_settings import SettingsConfigDict
from pydantic import BaseSettings

class Settings(BaseSettings):
    app_name: str = "Samir Decor Art"
    database_url: str = "sqlite:///./test.db"
    secret_key: str = "your-secret-key-here"
    smtp_host: str = "localhost"
    smtp_port: int = 587
    smtp_username: str = ""
    smtp_password: str = ""
    smtp_from_email: str = "noreply@samirdecorart.com"
    business_email: str = "info@samirdecorart.com"
    smtp_timeout: int = 30
    email_enabled: bool = False
    
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

settings = Settings()
