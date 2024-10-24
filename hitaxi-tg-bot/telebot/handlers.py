""" Import modules """

from telegram import (
    Update,
    InlineKeyboardButton,
    ReplyKeyboardMarkup,
)
from telegram.ext import (
    Application,
    CommandHandler,
    CallbackQueryHandler,
    filters,
    MessageHandler,
    CallbackContext,
)
from telebot.config import config


# Start command handler
async def on_start(
    update: Update, context: CallbackContext
) -> None:  # pylint: disable=unused-argument
    """Start command handler"""
    # Create a custom keyboard
    keyboard = [
        [
            InlineKeyboardButton("Open Web App", web_app={"url": config["WEBAPP_URL"]}),
        ],
        [
            InlineKeyboardButton("Settings", callback_data="on_settings"),
        ],
        [
            InlineKeyboardButton("Help", callback_data="on_help"),
        ],
    ]

    reply_markup = ReplyKeyboardMarkup(keyboard)
    await update.message.reply_text(
        "Welcome to the taxi bot! Click Open Web App button to explore features.",
        reply_markup=reply_markup,
    )


# Help command handler
async def on_help(
    update: Update, context: CallbackContext
) -> None:  # pylint: disable=unused-argument
    """Help command handler"""
    # Send the message with the inline keyboard
    await update.message.reply_text(
        """
        HiTaxi - Your Smart Taxi Assistant on Telegram! 🚖✨

        HiTaxi simplifies your travel with easy ride booking, real-time updates, 
        and customizable preferences—all via Telegram. Here’s what it offers:

        - **Book a Taxi**: Request a ride with a command.
        - **Track Your Ride**: Real-time location and updates.
        - **Payment Integration**: Pay easily or choose cash.
        - **Ride History**: Manage past trips.
        - **Driver Ratings**: Rate and review drivers.
        - **24/7 Support**: Assistance anytime.

        Start a chat and use /start to explore more features!
        """
    )


# Callback query handler
async def callback(
    update: Update, context: CallbackContext
) -> None:  # pylint: disable=unused-argument
    """Callback query handler"""
    query = update.callback_query
    await query.answer()

    # Handle button press
    option = query.data

    await query.reply_text(text=f"Selected option: {option}")


# Unknown command handler
async def unknown(
    update: Update, context: CallbackContext
) -> None:  # pylint: disable=unused-argument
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
