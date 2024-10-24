""" Import modules """

from flask import Flask
from telebot.taxibot import init_bot

app = Flask(__name__)


# Main function
def main():
    """Init telegram bot"""
    init_bot()


@app.route("/")
def app_root():
    """Root route"""
    return "Welcome HiTaxi Telegram bot!"


if __name__ == "__main__":
    main()
    app.run()
