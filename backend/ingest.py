from langchain_text_splitters import RecursiveCharacterTextSplitter

with open(
    "../data/Chaanakyaniti.txt",
    "r",
    encoding="cp1252"
) as f:
    text = f.read()

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=50
)

chunks = splitter.split_text(text)

print(f"Total Chunks: {len(chunks)}")

print("\nFIRST CHUNK:\n")
print(chunks[0])