""" Import modules """

from telegram import Update
from telegram.ext import (
    Application,
    CommandHandler,
    CallbackQueryHandler,
    filters,
    MessageHandler,
    CallbackContext,
)

HELP_SENTENCE = """
🚖 Welcome, Dear Traveler! 🎉\n
You are about to experience the first-ever taxi service on Telegram! 🎊 We pride ourselves on providing unmatched simplicity and convenience for all your journeys. 🌟\n
Let’s embark together! Allow us to take you where you need to go. 🚗💨 We handle everything, ensuring a smooth ride.\n
Click 'Open' to launch the app and effortlessly book your first ride!
"""


# Start command handler
async def on_start(
    update: Update, context: CallbackContext  # pylint: disable=unused-argument
) -> None:
    """Start command handler"""
    await update.message.reply_text(HELP_SENTENCE)


# Help command handler
async def on_help(
    update: Update, context: CallbackContext  # pylint: disable=unused-argument
) -> None:
    """Help command handler"""
    await update.message.reply_text(HELP_SENTENCE)


# Callback query handler
async def callback(
    update: Update, context: CallbackContext  # pylint: disable=unused-argument
) -> None:
    """Callback query handler"""
    query = update.callback_query
    await query.answer()

    # Handle button press
    option = query.data

    await query.reply_text(text=f"Selected option: {option}")


# Unknown command handler
async def unknown(
    update: Update, context: CallbackContext  # pylint: disable=unused-argument
) -> None:
    """Unknown command handler"""
    await update.message.reply_text("Sorry, I didn't understand that command.")


# Error handler
async def error(update: Update, context: CallbackContext) -> None:
    """Log Errors caused by Updates."""
    print(f"Update {update} caused error {context.error}")


# Add handlers
def add_handlers(bot_app: Application) -> None:
    """Add handlers to the bot"""
    bot_app.add_handler(CommandHandler("start", on_start))
    bot_app.add_handler(CommandHandler("help", on_help))
    bot_app.add_handler(CallbackQueryHandler(callback))
    bot_app.add_handler(MessageHandler(filters.Command, unknown))

    bot_app.add_error_handler(error)
