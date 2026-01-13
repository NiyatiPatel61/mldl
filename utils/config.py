"""
Configuration file for API endpoints and settings
"""

import os

# API Configuration
API_BASE_URL = os.getenv('API_BASE_URL', 'http://localhost:5000')

# Model Configuration
MODEL_PATH = os.getenv('MODEL_PATH', 'models/model.pkl')
DATA_PATH = os.getenv('DATA_PATH', 'data/cardio_train.csv')

# Frontend Configuration
APP_TITLE = "CardioVision AI"
APP_ICON = "💚"
PAGE_LAYOUT = "wide"
