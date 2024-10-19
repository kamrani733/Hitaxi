""" Import modules """

from telegram.ext import Application
from telebot.handlers import add_handlers
from telebot.config import config

# set token and create bot instance
bot_app = Application.builder().token(config["TELEGRAM_TOKEN"]).build()


# initialize bot such as set webook, handlers, etc
def init_bot():
    """Init telegram bot"""
    # add command handlers
    add_handlers(bot_app)

    # set webhook
    # await set_webhook()
    bot_app.run_polling()
