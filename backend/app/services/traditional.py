import sys
import time
from pathlib import Path

from app.config import BACKEND_DIR
from app.schemas.summary import SummaryResult
from app.services.text_utils import count_words, compression_percent

# extractive_summarizer.py sits directly inside backend/
if str(BACKEND_DIR) not in sys.path:
    sys.path.append(str(BACKEND_DIR))

from extractive_summarizer import ExtractiveSummarizer


class TraditionalService:
    def __init__(self):
        self.summarizer = ExtractiveSummarizer(num_sentences=3)
        self.loaded = True

    def summarize(self, text: str, num_sentences: int = 3) -> SummaryResult:
        start = time.perf_counter()
        summary = self.summarizer.summarize(text, num_sentences=num_sentences)
        elapsed_ms = (time.perf_counter() - start) * 1000

        original_words = count_words(text)
        summary_words = count_words(summary)
        return SummaryResult(
            method="traditional",
            summary=summary,
            original_words=original_words,
            summary_words=summary_words,
            compression_percent=compression_percent(original_words, summary_words),
            processing_time_ms=round(elapsed_ms, 1),
        )