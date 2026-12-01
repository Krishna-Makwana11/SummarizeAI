export type SummarizationMethod = "traditional" | "transformer";

export type SummaryLength = "short" | "medium" | "long";

export type SupportedFileExtension = ".pdf" | ".docx" | ".txt";

export interface UploadedDocumentMeta {
  id: string;
  name: string;
  sizeBytes: number;
  extension: SupportedFileExtension;
  mimeType: string;
  previewText: string;
  isSimulatedExtraction: boolean;
}

export interface SummarizeRequest {
  text: string;
  method: SummarizationMethod;
  length: SummaryLength;
  sourceFileName?: string;
}

export interface SummaryMetrics {
  originalWordCount: number;
  summaryWordCount: number;
  compressionPercentage: number;
  processingTimeMs: number;
  isDemoMetrics: boolean;
}

export interface SummarizeResponse {
  summary: string;
  method: SummarizationMethod;
  length: SummaryLength;
  metrics: SummaryMetrics;
  isMock: boolean;
  mockNotice: string;
  sampleLabel?: string;
}

export interface RougeMetric {
  metric: "ROUGE-1" | "ROUGE-2" | "ROUGE-L";
  traditional: number;
  transformer: number;
  description: string;
}

export interface CompareRequest {
  text: string;
  length: SummaryLength;
}

export interface CompareResponse {
  originalText: string;
  traditional: SummarizeResponse;
  transformer: SummarizeResponse;
  evaluationStats: {
    rougeScores: RougeMetric[];
    traditionalCompressionPct: number;
    transformerCompressionPct: number;
    isDemoData: boolean;
    disclaimer: string;
  };
}

export interface HealthResponse {
  status: "ok" | "mock-mode";
  backendConnected: boolean;
  message: string;
  endpoints: {
    traditional: string;
    transformer: string;
    compare: string;
    health: string;
  };
}

export interface SampleDocumentPreset {
  id: string;
  title: string;
  category: string;
  readingTimeMin: number;
  text: string;
}
