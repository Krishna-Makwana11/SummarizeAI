import os
from pathlib import Path

# backend/app/config.py -> project root is two levels above "backend"
BACKEND_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = BACKEND_DIR.parent

# Where the model files live. Can be overridden with environment variables
# (useful in deployment, where files may be in a different folder).
MODEL_DIR = Path(os.getenv("MODEL_DIR", PROJECT_ROOT / "model_artifacts" / "transformer_model"))
VOCAB_DIR = Path(os.getenv("VOCAB_DIR", PROJECT_ROOT / "model_artifacts" / "vocabulary"))

MODEL_PATH = MODEL_DIR / "best_model.pt"
CONFIG_PATH = MODEL_DIR / "config.json"
VOCAB_PATH = VOCAB_DIR / "vocab.json"

# Input limits
MIN_WORDS = 30          # too short to summarize meaningfully
MAX_CHARS = 50_000      # protects the server from huge requests

# Allowed frontend origins (comma-separated in the env var)
CORS_ORIGINS = [
    o.strip()
    for o in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
    if o.strip()
]