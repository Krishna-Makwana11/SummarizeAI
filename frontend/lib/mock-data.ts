import type {
  RougeMetric,
  SampleDocumentPreset,
  SummarizationMethod,
  SummaryLength,
} from "@/types/summarizer";

export const SAMPLE_DOCUMENTS: SampleDocumentPreset[] = [
  {
    id: "transformer-nlp",
    title: "Attention & Sequence Modeling in Modern NLP",
    category: "Research Paper",
    readingTimeMin: 3,
    text: `Natural language processing has undergone a fundamental architectural shift from recurrent sequence models to attention-based neural networks. Early statistical approaches relied heavily on term frequency weighting, n-gram statistics, and syntactic heuristics to identify salient phrases in documents. While computationally efficient and interpretable, frequency-based extractive methods cannot synthesize new phrasing or resolve long-range semantic dependencies across paragraphs.

Recurrent neural networks and long short-term memory architectures improved contextual representation by processing tokens sequentially. However, sequential recurrence limits parallel computation during training and introduces gradient bottlenecks when modeling documents spanning thousands of tokens. The introduction of the Transformer encoder-decoder architecture addressed both constraints by replacing recurrence with scaled dot-product self-attention and sinusoidal positional encodings.

In an encoder-decoder summarization system, the encoder projects input token embeddings into contextual representations through stacked multi-head self-attention and position-wise feed-forward layers. Multi-head attention enables the model to simultaneously attend to local syntactic structure and global thematic links across distant sentences. The decoder then generates target summary tokens autoregressively using masked self-attention and cross-attention over the encoder memory.

Evaluating summarization systems requires balancing factual fidelity against linguistic conciseness. Extractive baselines such as TF-IDF sentence scoring preserve verbatim phrasing from the source document and rarely fabricate facts, making them dependable for high-precision retrieval. Conversely, abstractive Transformer models trained from scratch on domain corpora produce fluent, cohesive summaries that compress redundant clauses into concise syntheses.`,
  },
  {
    id: "renewable-grid",
    title: "Grid-Scale Storage & Renewable Energy Integration",
    category: "Technical Report",
    readingTimeMin: 3,
    text: `Global electricity networks are integrating solar photovoltaic and wind generation at an unprecedented pace, creating new operational requirements for grid stability and dispatch reliability. Unlike conventional thermal power plants whose output can be scheduled continuously, variable renewable resources fluctuate across diurnal and seasonal weather cycles. Managing these fluctuations without curtailing clean generation requires coordinated investments in energy storage, transmission interconnects, and demand-side flexibility.

Utility-scale lithium-iron-phosphate battery systems have emerged as a primary solution for short-duration frequency regulation and four-hour peak shifting. Declining cell manufacturing costs and modular inverter architectures allow grid operators to deploy storage assets rapidly near congested substations. Nevertheless, multi-day weather lulls—often called Dunkelflaute periods—still exceed the economic duration limits of conventional electrochemical batteries.

Long-duration energy storage technologies, including pumped hydro expansion, iron-air batteries, compressed air caverns, and green hydrogen turbines, aim to bridge multi-day and seasonal deficits. Simultaneously, machine-learning-assisted forecasting systems combine satellite cloud-motion imagery with smart-meter telemetry to reduce reserve margin uncertainty. Together, diversified storage portfolios and predictive grid orchestration enable utilities to maintain sub-second frequency balance while decarbonizing regional power generation.`,
  },
  {
    id: "clinical-nlp",
    title: "Automated Summarization of Longitudinal Clinical Notes",
    category: "Healthcare Briefing",
    readingTimeMin: 2,
    text: `Modern electronic health record systems accumulate vast volumes of unstructured narrative text across outpatient visits, radiology impressions, laboratory commentaries, and hospital discharge summaries. Clinicians reviewing complex patient histories often spend valuable consultation time scanning repetitive boilerplate templates to locate recent medication adjustments or diagnostic trends.

Automated text summarization offers a promising mechanism to surface high-signal clinical context prior to patient encounters. Extractive summarization pipelines rank individual sentences by domain term salience and section position, preserving exact clinical terminology and dosage numbers directly from the source record. Abstractive neural models, by contrast, attempt to condense overlapping progress notes into unified longitudinal narratives.

Before any summarization workflow can assist clinical teams, rigorous validation protocols are essential. Systems must prevent hallucinated diagnoses, preserve negation cues such as the absence of acute symptoms, and maintain transparent traceability back to the original physician note. Human-in-the-loop review interfaces remain central to safe deployment in healthcare environments.`,
  },
];

type PresetSummaryMap = Record<
  string,
  Record<SummarizationMethod, Record<SummaryLength, string>>
>;

export const PRESET_MOCK_SUMMARIES: PresetSummaryMap = {
  "transformer-nlp": {
    traditional: {
      short:
        "Natural language processing has undergone a fundamental architectural shift from recurrent sequence models to attention-based neural networks. Extractive baselines such as TF-IDF sentence scoring preserve verbatim phrasing from the source document and rarely fabricate facts.",
      medium:
        "Natural language processing has undergone a fundamental architectural shift from recurrent sequence models to attention-based neural networks. Early statistical approaches relied heavily on term frequency weighting, n-gram statistics, and syntactic heuristics to identify salient phrases in documents. The introduction of the Transformer encoder-decoder architecture addressed both constraints by replacing recurrence with scaled dot-product self-attention and sinusoidal positional encodings. Extractive baselines such as TF-IDF sentence scoring preserve verbatim phrasing from the source document and rarely fabricate facts, making them dependable for high-precision retrieval.",
      long:
        "Natural language processing has undergone a fundamental architectural shift from recurrent sequence models to attention-based neural networks. Early statistical approaches relied heavily on term frequency weighting, n-gram statistics, and syntactic heuristics to identify salient phrases in documents. While computationally efficient and interpretable, frequency-based extractive methods cannot synthesize new phrasing or resolve long-range semantic dependencies across paragraphs. The introduction of the Transformer encoder-decoder architecture addressed both constraints by replacing recurrence with scaled dot-product self-attention and sinusoidal positional encodings. In an encoder-decoder summarization system, the encoder projects input token embeddings into contextual representations through stacked multi-head self-attention and position-wise feed-forward layers. Extractive baselines such as TF-IDF sentence scoring preserve verbatim phrasing from the source document and rarely fabricate facts, making them dependable for high-precision retrieval.",
    },
    transformer: {
      short:
        "NLP summarization evolved from TF-IDF extraction and sequential RNNs to parallelizable encoder-decoder Transformers, balancing extractive factual precision against fluent abstractive synthesis.",
      medium:
        "Modern NLP has transitioned from frequency-based heuristics and sequential RNNs to Transformer architectures powered by multi-head self-attention and positional encodings. While traditional TF-IDF extraction preserves exact source sentences with high factual reliability, encoder-decoder Transformers compress long-range context to generate concise, fluent abstractive summaries.",
      long:
        "Text summarization has progressed from statistical term-weighting methods and sequential recurrent networks to parallelized Transformer encoder-decoder models. By combining positional encodings with stacked multi-head self-attention and cross-attention, Transformers capture both local syntax and distant document themes without sequential bottlenecks. Although traditional TF-IDF extractive approaches remain valuable for preserving verbatim factual fidelity, custom-trained abstractive Transformers excel at condensing redundant passages into cohesive, readable summaries.",
    },
  },
  "renewable-grid": {
    traditional: {
      short:
        "Global electricity networks are integrating solar photovoltaic and wind generation at an unprecedented pace, creating new operational requirements for grid stability and dispatch reliability. Utility-scale lithium-iron-phosphate battery systems have emerged as a primary solution for short-duration frequency regulation and four-hour peak shifting.",
      medium:
        "Global electricity networks are integrating solar photovoltaic and wind generation at an unprecedented pace, creating new operational requirements for grid stability and dispatch reliability. Managing these fluctuations without curtailing clean generation requires coordinated investments in energy storage, transmission interconnects, and demand-side flexibility. Utility-scale lithium-iron-phosphate battery systems have emerged as a primary solution for short-duration frequency regulation and four-hour peak shifting. Long-duration energy storage technologies, including pumped hydro expansion, iron-air batteries, compressed air caverns, and green hydrogen turbines, aim to bridge multi-day and seasonal deficits.",
      long:
        "Global electricity networks are integrating solar photovoltaic and wind generation at an unprecedented pace, creating new operational requirements for grid stability and dispatch reliability. Unlike conventional thermal power plants whose output can be scheduled continuously, variable renewable resources fluctuate across diurnal and seasonal weather cycles. Managing these fluctuations without curtailing clean generation requires coordinated investments in energy storage, transmission interconnects, and demand-side flexibility. Utility-scale lithium-iron-phosphate battery systems have emerged as a primary solution for short-duration frequency regulation and four-hour peak shifting. Long-duration energy storage technologies, including pumped hydro expansion, iron-air batteries, compressed air caverns, and green hydrogen turbines, aim to bridge multi-day and seasonal deficits. Together, diversified storage portfolios and predictive grid orchestration enable utilities to maintain sub-second frequency balance while decarbonizing regional power generation.",
    },
    transformer: {
      short:
        "Rapid solar and wind adoption requires combining short-duration LFP batteries, multi-day long-duration storage, and predictive forecasting to keep power grids stable.",
      medium:
        "As variable solar and wind generation expands, utilities rely on modular LFP batteries for short-term peak shifting alongside emerging long-duration storage like pumped hydro, iron-air, and green hydrogen for multi-day lulls. Paired with predictive weather and telemetry forecasting, these diversified storage portfolios stabilize decarbonized grids.",
      long:
        "Integrating high shares of intermittent solar and wind power introduces variability that conventional scheduling cannot match alone. Grid operators address four-hour peaks and frequency regulation with rapidly deployed LFP battery systems, while multi-day weather deficits call for long-duration technologies such as pumped hydro, iron-air batteries, compressed air, and hydrogen turbines. Combined with transmission expansion and AI-assisted weather forecasting, these strategies safeguard grid reliability throughout decarbonization.",
    },
  },
  "clinical-nlp": {
    traditional: {
      short:
        "Modern electronic health record systems accumulate vast volumes of unstructured narrative text across outpatient visits, radiology impressions, laboratory commentaries, and hospital discharge summaries. Automated text summarization offers a promising mechanism to surface high-signal clinical context prior to patient encounters.",
      medium:
        "Modern electronic health record systems accumulate vast volumes of unstructured narrative text across outpatient visits, radiology impressions, laboratory commentaries, and hospital discharge summaries. Automated text summarization offers a promising mechanism to surface high-signal clinical context prior to patient encounters. Extractive summarization pipelines rank individual sentences by domain term salience and section position, preserving exact clinical terminology and dosage numbers directly from the source record. Human-in-the-loop review interfaces remain central to safe deployment in healthcare environments.",
      long:
        "Modern electronic health record systems accumulate vast volumes of unstructured narrative text across outpatient visits, radiology impressions, laboratory commentaries, and hospital discharge summaries. Clinicians reviewing complex patient histories often spend valuable consultation time scanning repetitive boilerplate templates to locate recent medication adjustments or diagnostic trends. Extractive summarization pipelines rank individual sentences by domain term salience and section position, preserving exact clinical terminology and dosage numbers directly from the source record. Before any summarization workflow can assist clinical teams, rigorous validation protocols are essential. Systems must prevent hallucinated diagnoses, preserve negation cues such as the absence of acute symptoms, and maintain transparent traceability back to the original physician note.",
    },
    transformer: {
      short:
        "Clinical summarization helps physicians extract key history from bloated EHR notes, though safe deployment demands strict negation fidelity, zero hallucinations, and human oversight.",
      medium:
        "Unstructured electronic health records often obscure critical medication and diagnostic updates inside repetitive templates. While extractive pipelines preserve exact clinical terms and dosages, abstractive models condense longitudinal notes into unified overviews—provided strict validation prevents hallucinations and preserves source traceability.",
      long:
        "Electronic health records contain dense narrative notes that slow pre-visit clinical review. Summarization tools streamline this workflow by either extracting high-salience verbatim sentences—preserving exact dosages and terminology—or generating cohesive longitudinal abstracts across visits. Safe clinical adoption depends on rigorous validation to eliminate fabricated findings, respect negation cues, and keep clinicians directly linked to underlying physician documentation.",
    },
  },
};

export const GENERIC_MOCK_SUMMARIES: Record<
  SummarizationMethod,
  Record<SummaryLength, string>
> = {
  traditional: {
    short:
      "[Demo Sample — Extractive Output] In production, the FastAPI Traditional NLP endpoint tokenizes your input with NLTK, computes TF-IDF sentence importance scores, and extracts the highest-ranked verbatim sentences without altering original phrasing.",
    medium:
      "[Demo Sample — Extractive Output] In production, the Traditional NLP pipeline preprocesses your text (sentence segmentation, stop-word removal, and NLTK tokenization) and scores each sentence using TF-IDF feature weights. The highest-scoring sentences are then selected in document order to produce a concise, factually grounded extractive summary.",
    long:
      "[Demo Sample — Extractive Output] When connected to the Python FastAPI backend, the Traditional NLP endpoint performs full linguistic preprocessing, builds a TF-IDF vector space across document sentences using Scikit-learn, and ranks sentences by cumulative term salience and structural position. Because extractive summarization selects original sentences verbatim, it preserves exact figures, named entities, and technical phrasing while reducing overall reading length.",
  },
  transformer: {
    short:
      "[Demo Sample — Abstractive Output] In production, our custom PyTorch Transformer encoder-decoder synthesizes key concepts from your text into newly phrased, concise sentences using learned multi-head self-attention.",
    medium:
      "[Demo Sample — Abstractive Output] When connected to the FastAPI backend, our PyTorch Transformer model encodes input tokens with positional encodings and multi-head self-attention before autoregressively decoding a fluent abstractive summary. Rather than copying sentences verbatim, the model condenses overlapping ideas into cohesive prose.",
    long:
      "[Demo Sample — Abstractive Output] In full backend mode, the custom-trained PyTorch encoder-decoder Transformer maps your document into contextual token embeddings, captures long-range semantic dependencies across paragraphs via multi-head attention, and generates a structured abstractive summary through cross-attention decoding. This frontend currently displays a clearly labeled sample mock output to demonstrate the complete SummarAI workspace experience.",
  },
};

export const ILLUSTRATIVE_ROUGE_SCORES: RougeMetric[] = [
  {
    metric: "ROUGE-1",
    traditional: 41.8,
    transformer: 46.4,
    description: "Unigram overlap between generated and reference summaries.",
  },
  {
    metric: "ROUGE-2",
    traditional: 19.2,
    transformer: 23.7,
    description: "Bigram overlap capturing local phrase fluency and accuracy.",
  },
  {
    metric: "ROUGE-L",
    traditional: 37.5,
    transformer: 43.1,
    description: "Longest common subsequence reflecting sentence-level structure.",
  },
];

export function buildSimulatedFilePreview(
  fileName: string,
  extension: ".pdf" | ".docx" | ".txt"
): string {
  if (extension === ".pdf") {
    return `[Simulated PDF Preview for "${fileName}" — Frontend Demo Only]\n\n${SAMPLE_DOCUMENTS[0].text}`;
  }
  if (extension === ".docx") {
    return `[Simulated Word (.docx) Preview for "${fileName}" — Frontend Demo Only]\n\n${SAMPLE_DOCUMENTS[1].text}`;
  }
  return SAMPLE_DOCUMENTS[2].text;
}
