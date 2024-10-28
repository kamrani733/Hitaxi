#!/bin/bash

# Navigate to the application directory
cd /home/site/wwwroot  # Adjust if necessary

# Create the virtual environment in wwwroot
python -m venv antenv

# Activate the virtual environment
source antenv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the application
python app.py
