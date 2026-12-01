import json
import time

import torch

from app.config import CONFIG_PATH, MODEL_PATH, VOCAB_PATH
from app.models.transformer import Config, Transformer
from app.schemas.summary import SummaryResult
from app.services.text_utils import (
    clean_text, compression_percent, count_words, detokenize, tokenize,
)


class TransformerService:
    def __init__(self):
        self.device = torch.device("cpu")

        with open(VOCAB_PATH, encoding="utf-8") as f:
            self.itos = json.load(f)["itos"]
        self.stoi = {w: i for i, w in enumerate(self.itos)}

        with open(CONFIG_PATH, encoding="utf-8") as f:
            raw_cfg = json.load(f)

        self.cfg = Config(
            raw_cfg,
            pad_id=self.stoi["<PAD>"],
            bos_id=self.stoi["<BOS>"],
            eos_id=self.stoi["<EOS>"],
            unk_id=self.stoi["<UNK>"],
        )

        self.model = Transformer(self.cfg).to(self.device)
        self.model.load_state_dict(torch.load(MODEL_PATH, map_location=self.device))
        self.model.eval()
        self.loaded = True

    def _encode(self, text: str) -> list[int]:
        tokens = tokenize(clean_text(text))
        ids = [self.stoi.get(w, self.cfg.unk_id) for w in tokens]
        return ids[: self.cfg.max_src_len]

    @torch.no_grad()
    def _generate(self, src_ids: list[int], max_len: int = 80, no_repeat_ngram: int = 3) -> list[int]:
        src = torch.tensor([src_ids], dtype=torch.long, device=self.device)
        memory, src_mask = self.model.encode(src)
        out = [self.cfg.bos_id]

        for _ in range(max_len):
            tgt = torch.tensor([out], dtype=torch.long, device=self.device)
            logits = self.model.decode(tgt, memory, src_mask)[0, -1]

            # Never output PAD, BOS or UNK
            logits[self.cfg.pad_id] = float("-inf")
            logits[self.cfg.bos_id] = float("-inf")
            logits[self.cfg.unk_id] = float("-inf")

            # Block repeating any 3-word sequence
            if len(out) >= no_repeat_ngram:
                prefix = tuple(out[-(no_repeat_ngram - 1):])
                for j in range(len(out) - no_repeat_ngram + 1):
                    if tuple(out[j:j + no_repeat_ngram - 1]) == prefix:
                        logits[out[j + no_repeat_ngram - 1]] = float("-inf")

            next_id = int(logits.argmax())
            if next_id == self.cfg.eos_id:
                break
            out.append(next_id)

        return out[1:]

    def summarize(self, text: str) -> SummaryResult:
        start = time.perf_counter()
        ids = self._generate(self._encode(text))
        summary = detokenize(" ".join(self.itos[i] for i in ids))
        elapsed_ms = (time.perf_counter() - start) * 1000

        original_words = count_words(text)
        summary_words = count_words(summary)
        return SummaryResult(
            method="transformer",
            summary=summary,
            original_words=original_words,
            summary_words=summary_words,
            compression_percent=compression_percent(original_words, summary_words),
            processing_time_ms=round(elapsed_ms, 1),
        )