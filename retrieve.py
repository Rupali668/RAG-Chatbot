import chromadb
from sentence_transformers import SentenceTransformer

print("Loading Model...")

model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)

print("Connecting ChromaDB...")

client = chromadb.PersistentClient(
    path="./chroma_db"
)

collection = client.get_collection(
    "chanakya"
)

question = input("Ask Question: ")

print("\nSearching...\n")

query_embedding = model.encode(
    question
).tolist()

results = collection.query(
    query_embeddings=[query_embedding],
    n_results=3
)

for i, doc in enumerate(results["documents"][0], start=1):
    print(f"\n========== RESULT {i} ==========\n")
    print(doc)