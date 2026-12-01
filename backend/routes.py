import re
import numpy as np
import nltk
from nltk.tokenize import sent_tokenize
from nltk.corpus import stopwords
from sklearn.feature_extraction.text import TfidfVectorizer

JUNK_PATTERNS = [
    r"scroll down for video", r"scroll down for more", r"read more:?",
    r"click here[^.]*", r"watch the video[^.]*", r"video\s*:",
    r"published:.*?(\||updated:)", r"updated:\s*\.?",
    r"\(CNN\)\s*(--)?", r"\(Reuters\)\s*(--)?", r"\(AP\)\s*(--)?",
]

class ExtractiveSummarizer:
    def __init__(self, num_sentences=3, position_weight=0.5,
                 min_words=8, max_words=60):
        self.num_sentences = num_sentences
        self.position_weight = position_weight
        self.min_words = min_words
        self.max_words = max_words
        self.stop_words = set(stopwords.words("english"))

    def _strip_junk(self, text):
        for p in JUNK_PATTERNS:
            text = re.sub(p, " ", text, flags=re.IGNORECASE)
        return re.sub(r"\s+", " ", text).strip()

    def _clean_sentence(self, sent):
        sent = re.sub(r"[^a-z0-9\s]", " ", sent.lower())
        return " ".join(w for w in sent.split() if w not in self.stop_words)

    def summarize(self, text, num_sentences=None):
        n = num_sentences or self.num_sentences
        text = self._strip_junk(text)

        seen, sentences = set(), []
        for s in sent_tokenize(text):
            s = s.strip()
            wc = len(s.split())
            key = s.lower()
            if wc < self.min_words or wc > self.max_words or key in seen:
                continue
            seen.add(key)
            sentences.append(s)

        if len(sentences) <= n:
            return " ".join(sentences)

        cleaned = [self._clean_sentence(s) for s in sentences]
        try:
            tfidf = TfidfVectorizer().fit_transform(cleaned)
        except ValueError:
            return " ".join(sentences[:n])

        scores = np.asarray(tfidf.sum(axis=1)).ravel()
        positions = 1.0 - (np.arange(len(sentences)) / len(sentences))
        scores = scores * (1.0 + self.position_weight * positions)

        top = sorted(np.argsort(scores)[::-1][:n])
        return " ".join(sentences[i] for i in top)
