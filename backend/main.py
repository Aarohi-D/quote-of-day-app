from __future__ import annotations

import random

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Quote of the Day API")

QUOTES: list[dict[str, str]] = [
    {"text": "Simplicity is the ultimate sophistication.", "author": "Leonardo da Vinci"},
    {"text": "What we think, we become.", "author": "Buddha"},
    {"text": "Do what you can, with what you have, where you are.", "author": "Theodore Roosevelt"},
    {"text": "The best way out is always through.", "author": "Robert Frost"},
    {"text": "Stay hungry, stay foolish.", "author": "Steve Jobs"},
    {"text": "If you want to go fast, go alone. If you want to go far, go together.", "author": "African Proverb"},
    {"text": "Make it work, make it right, make it fast.", "author": "Kent Beck"},
    {"text": "Whether you think you can or you think you can't, you're right.", "author": "Henry Ford"},
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to Quote API. Use /quote endpoint."}

@app.get("/quote")
def get_quote() -> dict[str, str]:
    return random.choice(QUOTES)

