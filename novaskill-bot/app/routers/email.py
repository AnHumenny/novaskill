import logging

from aiogram import F, Router
from aiogram.types import Message
from email_validator import EmailNotValidError, validate_email

from app.services.google_sheets import GoogleSheetsError, save_email

router = Router(name="email")


@router.message(F.text)
async def email_handler(message: Message):
    raw_email = message.text.strip()

    try:
        result = validate_email(
            raw_email,
            check_deliverability=False,
        )
        email = result.normalized

    except EmailNotValidError:
        await message.answer(
            "Похоже, это не email.\n"
            "Пожалуйста, отправь адрес в формате name@example.com."
        )
        return

    try:
        await save_email(email)
    except GoogleSheetsError:
        logging.exception("Ошибка сохранения email")
        await message.answer("Не удалось сохранить email. Попробуй позже.")
        return

    await message.answer(
        f" Email {email} успешно сохранён."
    )