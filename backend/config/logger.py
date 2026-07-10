import logging
import os
from logging.handlers import RotatingFileHandler

# Create logs folder if it doesn't exist
if not os.path.exists("logs"):
    os.makedirs("logs")

# Create logger
logger = logging.getLogger("ChanakyaAI")
logger.setLevel(logging.INFO)

# Prevent duplicate logs
logger.propagate = False

# Format of logs
formatter = logging.Formatter(
    "%(asctime)s | %(levelname)s | %(filename)s | %(funcName)s | %(message)s"
)

# Console Handler
console_handler = logging.StreamHandler()
console_handler.setFormatter(formatter)

# File Handler
file_handler = RotatingFileHandler(
    "logs/backend.log",
    maxBytes=5 * 1024 * 1024,   # 5 MB
    backupCount=3
)

file_handler.setFormatter(formatter)

# Avoid duplicate handlers
if not logger.handlers:
    logger.addHandler(console_handler)
    logger.addHandler(file_handler)