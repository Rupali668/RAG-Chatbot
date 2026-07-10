from sentence_transformers import SentenceTransformer

print("Loading Model...")

model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)

print("Model Loaded")

embedding = model.encode(
    "Who was Chanakya?"
)

print("Embedding Length:", len(embedding))