# reset_db.py

import chromadb

client = chromadb.PersistentClient(
    path="./chroma_db"
)

try:
    client.delete_collection("chanakya")
    print("Collection Deleted")
except:
    print("Collection Not Found")