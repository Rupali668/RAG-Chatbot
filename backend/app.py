from auth import auth
from flask import Flask, request, jsonify
from flask_jwt_extended import JWTManager
from flask_jwt_extended import jwt_required, get_jwt_identity
from flask_cors import CORS
from models.conversation import conversations

import os
from pathlib import Path
import chromadb

from groq import Groq
from groq import APIConnectionError, APIError, AuthenticationError
from dotenv import load_dotenv
from sentence_transformers import SentenceTransformer

BASE_DIR = Path(__file__).resolve().parent

load_dotenv(BASE_DIR / ".env")
load_dotenv(BASE_DIR.parent / ".env")
app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY")

jwt = JWTManager(app)
CORS(app)

app.register_blueprint(auth)

print("Loading Embedding Model...")

try:
    embedding_model = SentenceTransformer(
        "all-MiniLM-L6-v2",
        local_files_only=True
    )
except Exception:
    embedding_model = SentenceTransformer(
        "all-MiniLM-L6-v2"
    )

print("Connecting ChromaDB...")

chroma_client = chromadb.PersistentClient(
    path=str(BASE_DIR.parent / "chroma_db")
)

collection = chroma_client.get_collection(
    "chanakya"
)

print("Collection Count:", collection.count())

print("Connecting Groq...")

groq_client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


@app.route("/")
def home():
    return "Chanakya AI Backend Running"

# ----------------------------
# NEW CONVERSATION API
# ----------------------------

@app.route("/conversation/new", methods=["POST"])
@jwt_required()
def new_conversation():

    user_id = get_jwt_identity()

    result = conversations.insert_one({
        "user_id": user_id,
        "title": "New Chat",
        "messages": []
    })

    return jsonify({
        "conversationId": str(result.inserted_id)
    })


@app.route("/chat", methods=["POST"])
@jwt_required()
def chat():
    user_id = get_jwt_identity()

    print("Current User:", user_id)

    data = request.get_json(silent=True) or {}

    question = (data.get("question") or "").strip()

    if not question:
        return jsonify({
            "error": "Question is required."
        }), 400

    if not os.getenv("GROQ_API_KEY"):
        return jsonify({
            "error": "GROQ_API_KEY is missing. Add it to backend/.env or project .env."
        }), 500

    query_embedding = embedding_model.encode(
        question
    ).tolist()

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=10
    )

    print("\n" + "=" * 80)
    print("QUESTION:")
    print(question)

    print("\nRETRIEVED DOCUMENTS:")

    docs = results["documents"][0]

    for i, doc in enumerate(docs):
        print(f"\n----- DOCUMENT {i+1} -----")
        print(doc[:500])

    print("=" * 80)

    context = "\n\n".join(docs)

    prompt = f"""
You are Chanakya AI.

You answer as the ancient strategist Chanakya.

Rules:
1. Answer ONLY using the provided context.
2. Never invent facts or verses.
3. If the answer is not found in the context, reply exactly:

"I could not find this teaching in the retrieved Chanakya Niti text."

4. Explain Chanakya's wisdom in simple modern English.
5. Keep the answer relevant to the user's question.
6. Do NOT write one long paragraph.
7. ALWAYS return the answer in Markdown format.
8. Use headings, bullet points and short paragraphs.
9. Do NOT use tables.
10. Do NOT mention "according to the context" or "retrieved documents".

Return your answer in this structure:

# Teaching(One or two sentence summary.)

## Explanation-Explain the teaching in 2-4 short paragraphs.

## Conclusion

A short concluding paragraph.

Context:
{context}

Question:
{question}
"""

    try:
        response = groq_client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

    except AuthenticationError:
        return jsonify({
            "error": "Groq authentication failed. Check GROQ_API_KEY."
        }), 401

    except APIConnectionError:
        return jsonify({
            "error": "Could not connect to Groq. Check internet connection."
        }), 503

    except APIError as error:
        return jsonify({
            "error": f"Groq API error: {error.message}"
        }), 502

    answer = response.choices[0].message.content

    return jsonify({
        "question": question,
        "answer": answer,
        "sources": docs
    })


if __name__ == "__main__":
    app.run(
        debug=True,
        port=5000
    )