import os

from pymongo import MongoClient
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Read MongoDB URI from .env
MONGO_URI = os.getenv("MONGO_URI")

# Check if URI exists
if not MONGO_URI:
    raise Exception("MONGO_URI not found in .env")

# Create MongoDB Client
client = MongoClient(MONGO_URI)

# Connect to Database
db = client["chanakya_ai"]

# Collections
users_collection = db["users"]