import {
  GENERIC_MOCK_SUMMARIES,
  ILLUSTRATIVE_ROUGE_SCORES,
  PRESET_MOCK_SUMMARIES,
  SAMPLE_DOCUMENTS,
} from "@/lib/mock-data";
import { calculateCompressionPercentage, countWords } from "@/lib/utils";
import type {
  CompareRequest,
  CompareResponse,
  HealthResponse,
  RougeMetric,
  SummaryLength,
  SummarizationMethod,
  SummarizeRequest,
  SummarizeResponse,
} from "@/types/summarizer";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ||
  "http://localhost:8000";

const USE_MOCK_API = process.env.NEXT_PUBLIC_USE_MOCK_API !== "false";

export const API_ENDPOINTS = {
  traditional: `${API_BASE_URL}/api/summarize/traditional`,
  transformer: `${API_BASE_URL}/api/summarize/transformer`,
  compare: `${API_BASE_URL}/api/summarize/compare`,
  health: `${API_BASE_URL}/api/health`,
} as const;

const DEMO_NOTICE =
  "Demo Mode: Sample mock output shown for frontend demonstration. Connect the Python FastAPI backend for live NLP inference.";

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function findMatchingPresetId(text: string): string | null {
  const normalized = text.trim();
  for (const preset of SAMPLE_DOCUMENTS) {
    if (
      normalized === preset.text.trim() ||
      normalized.includes(preset.text.slice(0, 120))
    ) {
      return preset.id;
    }
  }
  return null;
}

function buildMockResponse(
  request: SummarizeRequest,
  method: SummarizationMethod
): SummarizeResponse {
  const presetId = findMatchingPresetId(request.text);
  const summaryText = presetId
    ? PRESET_MOCK_SUMMARIES[presetId][method][request.length]
    : GENERIC_MOCK_SUMMARIES[method][request.length];

  const originalWordCount = countWords(request.text);
  const summaryWordCount = countWords(summaryText);
  const compressionPercentage = calculateCompressionPercentage(
    originalWordCount,
    summaryWordCount
  );

  const simulatedTimeByMethod: Record<SummarizationMethod, number> = {
    traditional:
      request.length === "short" ? 140 : request.length === "medium" ? 185 : 230,
    transformer:
      request.length === "short" ? 480 : request.length === "medium" ? 640 : 820,
  };

  return {
    summary: summaryText,
    method,
    length: request.length,
    metrics: {
      originalWordCount,
      summaryWordCount,
      compressionPercentage,
      processingTimeMs: simulatedTimeByMethod[method],
      isDemoMetrics: true,
    },
    isMock: true,
    mockNotice: DEMO_NOTICE,
    sampleLabel: presetId
      ? `Matched Sample Preset (${presetId})`
      : "Custom Text Mock Sample",
  };
}

// ---------- Real backend integration ----------

// Shape returned by our FastAPI backend (snake_case, flat)
interface BackendResult {
  method: string;
  summary: string;
  original_words: number;
  summary_words: number;
  compression_percent: number;
  processing_time_ms: number;
}

interface BackendCompare {
  traditional: BackendResult;
  transformer: BackendResult;
}

// Real ROUGE results measured on 1,000 test articles (Phase 8)
const REAL_ROUGE_SCORES: RougeMetric[] = [
  {
    metric: "ROUGE-1",
    traditional: 35.8,
    transformer: 19.0,
    description: "Unigram overlap between generated and reference summaries.",
  },
  {
    metric: "ROUGE-2",
    traditional: 14.6,
    transformer: 2.6,
    description: "Bigram overlap capturing local phrase fluency and accuracy.",
  },
  {
    metric: "ROUGE-L",
    traditional: 22.4,
    transformer: 13.3,
    description: "Longest common subsequence reflecting sentence-level structure.",
  },
];

const LENGTH_TO_SENTENCES: Record<SummaryLength, number> = {
  short: 2,
  medium: 3,
  long: 5,
};

function toFrontendResponse(
  data: BackendResult,
  method: SummarizationMethod,
  length: SummaryLength
): SummarizeResponse {
  return {
    summary: data.summary,
    method,
    length,
    metrics: {
      originalWordCount: data.original_words,
      summaryWordCount: data.summary_words,
      compressionPercentage: data.compression_percent,
      processingTimeMs: data.processing_time_ms,
      isDemoMetrics: false,
    },
    isMock: false,
    mockNotice: "",
  };
}

async function postBackend<T>(
  url: string,
  text: string,
  length: SummaryLength
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        num_sentences: LENGTH_TO_SENTENCES[length],
      }),
    });
  } catch {
    throw new Error(
      "Cannot reach the backend. Make sure the FastAPI server is running."
    );
  }

  if (!response.ok) {
    let message = `Backend request failed (${response.status})`;
    try {
      const err = await response.json();
      if (typeof err.detail === "string") {
        message = err.detail;
      } else if (Array.isArray(err.detail) && err.detail[0]?.msg) {
        message = String(err.detail[0].msg).replace(/^Value error, /, "");
      }
    } catch {
      /* keep default message */
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

async function postJson<TRequest, TResponse>(
  url: string,
  payload: TRequest
): Promise<TResponse> {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Backend request failed (${response.status})`);
  }

  return (await response.json()) as TResponse;
}

export async function summarizeTraditional(
  request: SummarizeRequest
): Promise<SummarizeResponse> {
  if (!request.text.trim()) {
    throw new Error("Please paste text or upload a document before summarizing.");
  }

  if (USE_MOCK_API) {
    await sleep(650);
    return buildMockResponse(request, "traditional");
  }

    const data = await postBackend<BackendResult>(
    API_ENDPOINTS.traditional,
    request.text,
    request.length
  );
  return toFrontendResponse(data, "traditional", request.length);
}

export async function summarizeTransformer(
  request: SummarizeRequest
): Promise<SummarizeResponse> {
  if (!request.text.trim()) {
    throw new Error("Please paste text or upload a document before summarizing.");
  }

  if (USE_MOCK_API) {
    await sleep(850);
    return buildMockResponse(request, "transformer");
  }

    const data = await postBackend<BackendResult>(
    API_ENDPOINTS.transformer,
    request.text,
    request.length
  );
  return toFrontendResponse(data, "transformer", request.length);
}

export async function summarizeText(
  request: SummarizeRequest
): Promise<SummarizeResponse> {
  return request.method === "traditional"
    ? summarizeTraditional(request)
    : summarizeTransformer(request);
}

export async function compareModels(
  request: CompareRequest
): Promise<CompareResponse> {
  if (!request.text.trim()) {
    throw new Error("Please provide source text to run model comparison.");
  }

  if (USE_MOCK_API) {
    await sleep(850);
    const traditional = buildMockResponse(
      { text: request.text, method: "traditional", length: request.length },
      "traditional"
    );
    const transformer = buildMockResponse(
      { text: request.text, method: "transformer", length: request.length },
      "transformer"
    );

    return {
      originalText: request.text,
      traditional,
      transformer,
      evaluationStats: {
        rougeScores: ILLUSTRATIVE_ROUGE_SCORES,
        traditionalCompressionPct: traditional.metrics.compressionPercentage,
        transformerCompressionPct: transformer.metrics.compressionPercentage,
        isDemoData: true,
        disclaimer:
          "Illustrative demo data only. Actual ROUGE-1, ROUGE-2, and ROUGE-L scores require reference summaries and Python backend evaluation.",
      },
    };
  }

    const data = await postBackend<BackendCompare>(
    API_ENDPOINTS.compare,
    request.text,
    request.length
  );
  const traditional = toFrontendResponse(data.traditional, "traditional", request.length);
  const transformer = toFrontendResponse(data.transformer, "transformer", request.length);

  return {
    originalText: request.text,
    traditional,
    transformer,
    evaluationStats: {
      rougeScores: REAL_ROUGE_SCORES,
      traditionalCompressionPct: traditional.metrics.compressionPercentage,
      transformerCompressionPct: transformer.metrics.compressionPercentage,
      isDemoData: false,
      disclaimer:
        "ROUGE scores were measured on 1,000 CNN/DailyMail test articles during model evaluation. They are fixed benchmark results, not computed for the text you entered.",
    },
  };
}

export async function checkHealth(): Promise<HealthResponse> {
  if (USE_MOCK_API) {
    return {
      status: "mock-mode",
      backendConnected: false,
      message:
        "Frontend running in Demo Mode. Configure NEXT_PUBLIC_API_BASE_URL and NEXT_PUBLIC_USE_MOCK_API=false to connect FastAPI.",
      endpoints: API_ENDPOINTS,
    };
  }

  const response = await fetch(API_ENDPOINTS.health);
  if (!response.ok) {
    throw new Error(`Health check failed (${response.status})`);
  }
    const data = await response.json();
  return {
    status: "ok",
    backendConnected: Boolean(data.transformer_loaded && data.traditional_loaded),
    message: "Connected to the FastAPI backend.",
    endpoints: API_ENDPOINTS,
  };
}
