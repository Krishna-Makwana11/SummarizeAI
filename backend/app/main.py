from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import router
from app.config import CORS_ORIGINS
from app.services.traditional import TraditionalService
from app.services.transformer_service import TransformerService


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Runs once when the server starts
    app.state.traditional = TraditionalService()
    app.state.transformer = TransformerService()
    print("Models loaded.")
    yield


app = FastAPI(title="NLP Text Summarizer API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)


@app.get("/")
def root():
    return {"message": "NLP Text Summarizer API. See /docs for the endpoints."}