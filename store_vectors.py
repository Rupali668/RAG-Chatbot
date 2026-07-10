import chromadb
from pathlib import Path
from sentence_transformers import SentenceTransformer
from langchain_text_splitters import RecursiveCharacterTextSplitter

print("Reading File...")



BASE_DIR = Path(__file__).resolve().parent

file_path = BASE_DIR / "data" / "Chaanakyaniti.txt"

with open(
    file_path,
    "r",
    encoding="cp1252"
) as f:
    text = f.read()

print("Chunking...")

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=50
)

chunks = splitter.split_text(text)

print(f"Total Chunks Created: {len(chunks)}")

print("Loading Embedding Model...")

try:
    model = SentenceTransformer(
        "all-MiniLM-L6-v2",
        local_files_only=True
    )
except Exception:
    model = SentenceTransformer(
        "all-MiniLM-L6-v2"
    )

print("Connecting ChromaDB...")

client = chromadb.PersistentClient(
    path="./chroma_db"
)

collection = client.get_or_create_collection(
    name="chanakya"
)

print("Creating Embeddings...")

for i, chunk in enumerate(chunks):

    embedding = model.encode(
        chunk
    ).tolist()

    collection.add(
        ids=[str(i)],
        documents=[chunk],
        embeddings=[embedding]
    )

    if i % 20 == 0:
        print(f"Processed {i}/{len(chunks)}")

print("\nVectors Stored Successfully")
print("Collection Count:", collection.count())