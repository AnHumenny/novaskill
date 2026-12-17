import os
from dataclasses import dataclass

from dotenv import load_dotenv

load_dotenv()


@dataclass(frozen=True)
class Settings:
    bot_token: str
    google_script_url: str
    api_secret: str


def load_settings() -> Settings:
    required = {
        "BOT_TOKEN": os.getenv("BOT_TOKEN"),
        "GOOGLE_SCRIPT_URL": os.getenv("GOOGLE_SCRIPT_URL"),
        "API_SECRET": os.getenv("API_SECRET"),
    }

    missing = [key for key, value in required.items() if not value]

    if missing:
        raise RuntimeError(
            f"Не заполнены переменные окружения: {', '.join(missing)}"
        )

    return Settings(
        bot_token=required["BOT_TOKEN"],
        google_script_url=required["GOOGLE_SCRIPT_URL"],
        api_secret=required["API_SECRET"],
    )


settings = load_settings()
