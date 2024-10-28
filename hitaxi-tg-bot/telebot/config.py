""" Import modules """

import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Import Variables from Environment
TELEGRAM_TOKEN = os.getenv("TELEGRAM_TOKEN")
TELEGRAM_USER_NAME = os.getenv("TELEGRAM_USER_NAME")
WEBAPP_URL = os.getenv("WEBAPP_URL")

config = {
    "TELEGRAM_TOKEN": TELEGRAM_TOKEN,
    "TELEGRAM_USER_NAME": TELEGRAM_USER_NAME,
    "WEBAPP_URL": WEBAPP_URL,
}
