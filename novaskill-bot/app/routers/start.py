from aiogram import Router
from aiogram.filters import CommandStart
from aiogram.types import Message

router = Router(name="start")


@router.message(CommandStart())
async def start_handler(message: Message):
    await message.answer(
        "Привет! Отправь мне свой email, и я сохраню его в таблице."
    )
