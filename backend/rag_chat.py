import os
import chromadb
from groq import Groq
from dotenv import load_dotenv
from sentence_transformers import SentenceTransformer

load_dotenv()

client_groq = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)

client_db = chromadb.PersistentClient(
    path="./chroma_db"
)

collection = client_db.get_collection(
    "chanakya"
)

question = input("Ask Question: ")

query_embedding = model.encode(
    question
).tolist()

results = collection.query(
    query_embeddings=[query_embedding],
    n_results=3
)

context = "\n\n".join(
    results["documents"][0]
)

prompt = f"""
You are Chanakya AI.

Answer ONLY from the provided context.

Context:
{context}

Question:
{question}
"""

response = client_groq.chat.completions.create(
    model="llama-3.3-70b-versatile",
    messages=[
        {
            "role": "user",
            "content": prompt
        }
    ]
)

print("\nANSWER:\n")
print(
    response.choices[0].message.content
)