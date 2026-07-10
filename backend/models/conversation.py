from pymongo import MongoClient
import os

client = MongoClient(os.getenv("MONGO_URI"))

db = client["chanakya_ai"]

conversations = db["conversations"]