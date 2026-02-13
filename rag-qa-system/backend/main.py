import os
from typing import List, Optional, Dict, Any
from pathlib import Path

import numpy as np
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from pydantic import BaseModel

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from sentence_transformers import SentenceTransformer


# -------------------------
# App setup
# -------------------------
load_dotenv()

app = FastAPI(title="Local RAG QA API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = Path(__file__).resolve().parent
UPLOAD_DIR = BASE_DIR / "data" / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


# -------------------------
# Request model
# -------------------------
class QuestionRequest(BaseModel):
    question: str


# -------------------------
# In-memory storage
# -------------------------
CHUNKS: List[Dict[str, Any]] = []
CHUNK_EMB: Optional[np.ndarray] = None

EMBED_MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"
embedder = SentenceTransformer(EMBED_MODEL_NAME)


# -------------------------
# Helpers
# -------------------------
def normalize(v: np.ndarray) -> np.ndarray:
    norm = np.linalg.norm(v, axis=1, keepdims=True) + 1e-12
    return v / norm


def embed_texts(texts: List[str]) -> np.ndarray:
    emb = embedder.encode(texts, convert_to_numpy=True)
    return normalize(np.array(emb, dtype=np.float32))


def top_k_similar(question: str, k: int = 4) -> List[Dict[str, Any]]:
    if CHUNK_EMB is None or not CHUNKS:
        return []

    q_emb = embed_texts([question])
    scores = (CHUNK_EMB @ q_emb.T).reshape(-1)

    idxs = np.argsort(scores)[::-1][:k]
    results = []
    for i in idxs:
        r = dict(CHUNKS[i])
        r["score"] = float(scores[i])
        results.append(r)
    return results


# -------------------------
# Routes
# -------------------------
@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    global CHUNKS, CHUNK_EMB

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files supported")

    path = UPLOAD_DIR / file.filename
    with open(path, "wb") as f:
        f.write(await file.read())

    loader = PyPDFLoader(str(path))
    docs = loader.load()

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=800,
        chunk_overlap=150
    )
    chunks = splitter.split_documents(docs)

    CHUNKS = []
    texts = []

    for i, c in enumerate(chunks):
        text = (c.page_content or "").strip()
        if not text:
            continue
        CHUNKS.append({
            "id": i,
            "text": text,
            "metadata": c.metadata or {}
        })
        texts.append(text)

    if not texts:
        raise HTTPException(status_code=400, detail="No readable text in PDF")

    CHUNK_EMB = embed_texts(texts)

    print("FIRST CHUNK PREVIEW:")
    print(CHUNKS[0]["text"][:300])

    return {
        "message": "Document uploaded and indexed",
        "chunks": len(CHUNKS),
        "embedding_model": EMBED_MODEL_NAME
    }


@app.post("/ask")
async def ask_question(req: QuestionRequest):
    question = req.question.strip()

    if not question:
        raise HTTPException(status_code=400, detail="Question required")

    retrieved = top_k_similar(question, k=4)

    if not retrieved:
        return {"answer": "No document uploaded yet"}

    print("SIMILARITIES:", [round(r["score"], 3) for r in retrieved])

    # Heuristic for title questions
    if "title" in question.lower():
        first_lines = CHUNKS[0]["text"].splitlines()
        return {
            "question": question,
            "answer": first_lines[0],
            "confidence": "heuristic"
        }

    # Pick BEST scoring chunk
    best = max(retrieved, key=lambda x: x["score"])
    score = best["score"]

    answer = best["text"][:1200]

    return {
        "question": question,
        "answer": answer,
        "confidence": "high" if score >= 0.20 else "low",
        "best_similarity": score
    }
