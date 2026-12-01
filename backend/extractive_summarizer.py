
import re
import numpy as np
import nltk

from nltk.tokenize import sent_tokenize
from nltk.corpus import stopwords
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


JUNK_PATTERNS = [
    r"scroll down for video",
    r"scroll down for more",
    r"read more:?",
    r"click here[^.]*",
    r"watch the video[^.]*",
    r"video\s*:",
    r"published:.*?(\||updated:)",
    r"updated:\s*\.?",
    r"\(CNN\)\s*(--)?",
    r"\(Reuters\)\s*(--)?",
    r"\(AP\)\s*(--)?",
]


class ExtractiveSummarizer:

    def __init__(
        self,
        num_sentences=3,
        position_weight=0.15,
        min_words=5,
        max_words=70,
        redundancy_threshold=0.75
    ):
        self.num_sentences = num_sentences
        self.position_weight = position_weight
        self.min_words = min_words
        self.max_words = max_words
        self.redundancy_threshold = redundancy_threshold

        try:
            self.stop_words = set(stopwords.words("english"))
        except LookupError:
            nltk.download("stopwords")
            self.stop_words = set(stopwords.words("english"))

    def _strip_junk(self, text):
        for pattern in JUNK_PATTERNS:
            text = re.sub(
                pattern,
                " ",
                text,
                flags=re.IGNORECASE
            )

        return re.sub(r"\s+", " ", text).strip()

    def _clean_sentence(self, sentence):
        sentence = re.sub(
            r"[^a-z0-9\s]",
            " ",
            sentence.lower()
        )

        words = sentence.split()

        return " ".join(
            word for word in words
            if word not in self.stop_words
        )

    def summarize(self, text, num_sentences=None):

        n = num_sentences or self.num_sentences

        if not text or not text.strip():
            return ""

        text = self._strip_junk(text)
        raw_sentences = sent_tokenize(text)

        sentences = []
        seen = set()

        for sentence in raw_sentences:
            sentence = sentence.strip()
            word_count = len(sentence.split())
            key = sentence.lower()

            if word_count < self.min_words:
                continue

            if word_count > self.max_words:
                continue

            if key in seen:
                continue

            seen.add(key)
            sentences.append(sentence)

        if not sentences:
            return ""

        if len(sentences) <= n:
            return " ".join(sentences)

        cleaned = [
            self._clean_sentence(sentence)
            for sentence in sentences
        ]

        valid = [
            (sentence, clean)
            for sentence, clean in zip(sentences, cleaned)
            if clean.strip()
        ]

        if not valid:
            return " ".join(sentences[:n])

        sentences, cleaned = map(list, zip(*valid))

        try:
            vectorizer = TfidfVectorizer(
                stop_words="english",
                ngram_range=(1, 2),
                sublinear_tf=True
            )

            tfidf_matrix = vectorizer.fit_transform(cleaned)

        except ValueError:
            return " ".join(sentences[:n])

        word_counts = np.array([
            len(sentence.split())
            for sentence in sentences
        ])

        tfidf_scores = (
            np.asarray(tfidf_matrix.sum(axis=1)).ravel()
            / np.sqrt(word_counts)
        )

        positions = (
            1.0 - np.arange(len(sentences)) / len(sentences)
        )

        scores = tfidf_scores * (
            1.0 + self.position_weight * positions
        )

        ranked_indices = np.argsort(scores)[::-1]
        selected_indices = []

        for idx in ranked_indices:

            if len(selected_indices) >= n:
                break

            candidate = tfidf_matrix[idx]

            if selected_indices:
                selected_vectors = tfidf_matrix[
                    selected_indices
                ]

                similarities = cosine_similarity(
                    candidate,
                    selected_vectors
                )[0]

                if np.max(similarities) > self.redundancy_threshold:
                    continue

            selected_indices.append(int(idx))

        if len(selected_indices) < min(n, len(sentences)):
            for idx in ranked_indices:
                idx = int(idx)

                if idx not in selected_indices:
                    selected_indices.append(idx)

                if len(selected_indices) >= n:
                    break

        selected_indices.sort()

        return " ".join(
            sentences[idx]
            for idx in selected_indices
        )
