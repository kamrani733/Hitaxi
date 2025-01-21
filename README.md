# hitaxi

HiTaxi Telegram bot and webapp

# How to run the bot

Install python and requirements

```
pip install -r requirements.txt
```

Add .env file with TELEGRAM_TOKEN and WEBAPP_URL

```
# Use this token to access the HTTP API:
TELEGRAM_TOKEN = "7330174519:AAEge4YLrKqCBYRgfUMPZkR6O42cvokc8lU"

# Bot user name.
TELEGRAM_USER_NAME = "M2TaxiBot"

# Heroku app link
WEBAPP_URL = "https://test-app.hitaxi.cab"
```

Run app

```
py app.py
ngrok http 5000
```

https://nominatim.openstreetmap.org/search.php?q=Lviv&polygon_geojson=1&format=json
