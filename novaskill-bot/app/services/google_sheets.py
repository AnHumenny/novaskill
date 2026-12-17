import json

import aiohttp

from app.config import settings

class GoogleSheetsError(Exception):
    pass

async def save_email(email: str) -> None:
    payload = {
        "email": email,
        "secret": settings.api_secret,
    }

    timeout = aiohttp.ClientTimeout(total=30)

    async with aiohttp.ClientSession(timeout=timeout) as session:
        async with session.post(
            settings.google_script_url,
            json=payload,
            allow_redirects=True,
        ) as response:
            response_text = await response.text()

            if response.status != 200:
                raise RuntimeError(
                    f"Google Apps Script вернул HTTP {response.status}"
                )

            try:
                result = json.loads(response_text)
            except json.JSONDecodeError as error:
                raise RuntimeError(
                    "Google Apps Script вернул некорректный ответ"
                ) from error

            if not result.get("success"):
                raise RuntimeError(
                    result.get("error", "Неизвестная ошибка Google Sheets")
                )
