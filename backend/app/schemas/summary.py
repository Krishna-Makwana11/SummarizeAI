from pydantic import BaseModel, Field, field_validator
from app.config import MAX_CHARS, MIN_WORDS


class SummarizeRequest(BaseModel):
    text: str = Field(..., description="The text to summarize")
    num_sentences: int = Field(3, ge=1, le=6, description="Sentences for the traditional method")

    @field_validator("text")
    @classmethod
    def validate_text(cls, v: str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("Text must not be empty.")
        if len(v) > MAX_CHARS:
            raise ValueError(f"Text is too long (max {MAX_CHARS} characters).")
        if len(v.split()) < MIN_WORDS:
            raise ValueError(f"Please enter at least {MIN_WORDS} words.")
        return v


class SummaryResult(BaseModel):
    method: str
    summary: str
    original_words: int
    summary_words: int
    compression_percent: float
    processing_time_ms: float


class CompareResponse(BaseModel):
    traditional: SummaryResult
    transformer: SummaryResult
    rouge: dict | None = None


class HealthResponse(BaseModel):
    status: str
    transformer_loaded: bool
    traditional_loaded: bool