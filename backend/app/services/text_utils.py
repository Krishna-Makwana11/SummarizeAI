import re
from nltk.tokenize import word_tokenize


def count_words(text: str) -> int:
    return len(text.split())


def clean_text(text: str) -> str:
    """Same cleaning as in the Colab notebook (Phase 3)."""
    text = re.sub(r"^.{0,80}?\((CNN|Reuters|AP|EW\.com)\)\s*(--|-)?\s*", "", text)
    text = re.sub(r"^By \. .*? \. (PUBLISHED: .*? \| \. UPDATED: .*? \. )?", "", text)
    text = re.sub(r"http\S+|www\.\S+", " ", text)
    text = text.lower()
    text = re.sub(r"\s+", " ", text).strip()
    return text


def tokenize(text: str) -> list[str]:
    return word_tokenize(text)


def detokenize(tokens_text: str) -> str:
    """Turn 'word , word .' back into 'word, word.' for display."""
    text = re.sub(r"\s+([.,!?;:%])", r"\1", tokens_text)
    text = re.sub(r"\s+('s|n't|'re|'ve|'ll|'d)", r"\1", text)
    text = text.replace("`` ", '"').replace(" ''", '"')
    return text.strip()


def compression_percent(original_words: int, summary_words: int) -> float:
    if original_words == 0:
        return 0.0
    return round((1 - summary_words / original_words) * 100, 1)