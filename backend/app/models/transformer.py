import math
import torch
import torch.nn as nn
import torch.nn.functional as F


class Config:
    """Built from config.json (saved in Colab) plus the special-token ids."""
    def __init__(self, d, pad_id, bos_id, eos_id, unk_id):
        self.vocab_size = d["vocab_size"]
        self.d_model = d["d_model"]
        self.n_heads = d["n_heads"]
        self.n_layers = d["n_layers"]
        self.d_ff = d["d_ff"]
        self.dropout = d["dropout"]
        self.max_src_len = d["max_src_len"]
        self.max_tgt_len = d["max_tgt_len"]
        self.pad_id, self.bos_id, self.eos_id, self.unk_id = pad_id, bos_id, eos_id, unk_id


class TokenEmbedding(nn.Module):
    def __init__(self, vocab_size, d_model, pad_id):
        super().__init__()
        self.embed = nn.Embedding(vocab_size, d_model, padding_idx=pad_id)
        self.scale = math.sqrt(d_model)

    def forward(self, x):
        return self.embed(x) * self.scale


class PositionalEncoding(nn.Module):
    def __init__(self, d_model, dropout, max_len=512):
        super().__init__()
        self.dropout = nn.Dropout(dropout)
        pe = torch.zeros(max_len, d_model)
        position = torch.arange(0, max_len).unsqueeze(1).float()
        div_term = torch.exp(torch.arange(0, d_model, 2).float() * (-math.log(10000.0) / d_model))
        pe[:, 0::2] = torch.sin(position * div_term)
        pe[:, 1::2] = torch.cos(position * div_term)
        self.register_buffer("pe", pe.unsqueeze(0))

    def forward(self, x):
        return self.dropout(x + self.pe[:, : x.size(1)])


def scaled_dot_product_attention(q, k, v, mask=None):
    d_k = q.size(-1)
    scores = torch.matmul(q, k.transpose(-2, -1)) / math.sqrt(d_k)
    if mask is not None:
        scores = scores.masked_fill(~mask, float("-inf"))
    weights = F.softmax(scores, dim=-1)
    return torch.matmul(weights, v), weights


class MultiHeadAttention(nn.Module):
    def __init__(self, d_model, n_heads, dropout):
        super().__init__()
        self.n_heads = n_heads
        self.d_k = d_model // n_heads
        self.w_q = nn.Linear(d_model, d_model)
        self.w_k = nn.Linear(d_model, d_model)
        self.w_v = nn.Linear(d_model, d_model)
        self.w_o = nn.Linear(d_model, d_model)
        self.dropout = nn.Dropout(dropout)

    def _split_heads(self, x):
        B, L, _ = x.shape
        return x.view(B, L, self.n_heads, self.d_k).transpose(1, 2)

    def forward(self, query, key, value, mask=None):
        q = self._split_heads(self.w_q(query))
        k = self._split_heads(self.w_k(key))
        v = self._split_heads(self.w_v(value))
        out, weights = scaled_dot_product_attention(q, k, v, mask)
        out = self.dropout(out)
        B, _, L, _ = out.shape
        out = out.transpose(1, 2).contiguous().view(B, L, -1)
        return self.w_o(out), weights


class FeedForward(nn.Module):
    def __init__(self, d_model, d_ff, dropout):
        super().__init__()
        self.linear1 = nn.Linear(d_model, d_ff)
        self.linear2 = nn.Linear(d_ff, d_model)
        self.dropout = nn.Dropout(dropout)

    def forward(self, x):
        return self.linear2(self.dropout(F.relu(self.linear1(x))))


class EncoderLayer(nn.Module):
    def __init__(self, cfg):
        super().__init__()
        self.self_attn = MultiHeadAttention(cfg.d_model, cfg.n_heads, cfg.dropout)
        self.ffn = FeedForward(cfg.d_model, cfg.d_ff, cfg.dropout)
        self.norm1 = nn.LayerNorm(cfg.d_model)
        self.norm2 = nn.LayerNorm(cfg.d_model)
        self.dropout = nn.Dropout(cfg.dropout)

    def forward(self, x, src_mask):
        a, _ = self.self_attn(x, x, x, src_mask)
        x = self.norm1(x + self.dropout(a))
        return self.norm2(x + self.dropout(self.ffn(x)))


class DecoderLayer(nn.Module):
    def __init__(self, cfg):
        super().__init__()
        self.self_attn = MultiHeadAttention(cfg.d_model, cfg.n_heads, cfg.dropout)
        self.cross_attn = MultiHeadAttention(cfg.d_model, cfg.n_heads, cfg.dropout)
        self.ffn = FeedForward(cfg.d_model, cfg.d_ff, cfg.dropout)
        self.norm1 = nn.LayerNorm(cfg.d_model)
        self.norm2 = nn.LayerNorm(cfg.d_model)
        self.norm3 = nn.LayerNorm(cfg.d_model)
        self.dropout = nn.Dropout(cfg.dropout)

    def forward(self, y, memory, tgt_mask, src_mask):
        a, _ = self.self_attn(y, y, y, tgt_mask)
        y = self.norm1(y + self.dropout(a))
        c, _ = self.cross_attn(y, memory, memory, src_mask)
        y = self.norm2(y + self.dropout(c))
        return self.norm3(y + self.dropout(self.ffn(y)))


class Encoder(nn.Module):
    def __init__(self, cfg):
        super().__init__()
        self.embed = TokenEmbedding(cfg.vocab_size, cfg.d_model, cfg.pad_id)
        self.pos = PositionalEncoding(cfg.d_model, cfg.dropout)
        self.layers = nn.ModuleList([EncoderLayer(cfg) for _ in range(cfg.n_layers)])

    def forward(self, src, src_mask):
        x = self.pos(self.embed(src))
        for layer in self.layers:
            x = layer(x, src_mask)
        return x


class Decoder(nn.Module):
    def __init__(self, cfg):
        super().__init__()
        self.embed = TokenEmbedding(cfg.vocab_size, cfg.d_model, cfg.pad_id)
        self.pos = PositionalEncoding(cfg.d_model, cfg.dropout)
        self.layers = nn.ModuleList([DecoderLayer(cfg) for _ in range(cfg.n_layers)])

    def forward(self, tgt, memory, tgt_mask, src_mask):
        y = self.pos(self.embed(tgt))
        for layer in self.layers:
            y = layer(y, memory, tgt_mask, src_mask)
        return y


class Transformer(nn.Module):
    def __init__(self, cfg):
        super().__init__()
        self.cfg = cfg
        self.encoder = Encoder(cfg)
        self.decoder = Decoder(cfg)
        self.output_layer = nn.Linear(cfg.d_model, cfg.vocab_size)

    def make_src_mask(self, src):
        return (src != self.cfg.pad_id).unsqueeze(1).unsqueeze(2)

    def make_tgt_mask(self, tgt):
        L = tgt.size(1)
        pad = (tgt != self.cfg.pad_id).unsqueeze(1).unsqueeze(2)
        causal = torch.tril(torch.ones(L, L, dtype=torch.bool, device=tgt.device))
        return pad & causal.unsqueeze(0).unsqueeze(0)

    def encode(self, src):
        src_mask = self.make_src_mask(src)
        return self.encoder(src, src_mask), src_mask

    def decode(self, tgt, memory, src_mask):
        tgt_mask = self.make_tgt_mask(tgt)
        return self.output_layer(self.decoder(tgt, memory, tgt_mask, src_mask))

    def forward(self, src, tgt_in):
        memory, src_mask = self.encode(src)
        return self.decode(tgt_in, memory, src_mask)