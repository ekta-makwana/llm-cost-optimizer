export type ProviderId =
  | "openai"
  | "anthropic"
  | "google"
  | "mistral"
  | "deepseek"
  | "groq";

export type ModelSize = "flagship" | "mid" | "small";

export type TaskType =
  | "chat"
  | "classification"
  | "summarisation"
  | "code"
  | "rag"
  | "agentic";

export type QualityRequirement = "frontier" | "good_enough" | "cheapest";

/** 1 = frontier, 2 = strong, 3 = good enough for simple tasks */
export type QualityTier = 1 | 2 | 3;

export interface ModelPricing {
  id: string;
  provider: ProviderId;
  name: string;
  size: ModelSize;
  /** USD per 1M tokens */
  inputPerM: number;
  outputPerM: number;
  cacheWritePerM?: number;
  cacheReadPerM?: number;
  /** 0.5 means 50% off for batch traffic */
  batchDiscount?: number;
  sourceUrl: string;
  /** YYYY-MM-DD */
  checkedOn: string;
}

export interface WorkloadLine {
  id: string;
  label: string;
  modelId: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  task: TaskType;
  quality: QualityRequirement;
  /** 0 to 1: share of input that is a repeated prefix */
  repeatedPrefixShare: number;
  /** 0 to 1: share of requests that can wait up to 24h */
  batchableShare: number;
}

export type LeverName = "downgrade" | "routing" | "caching" | "batch" | "committed";

export interface LineResult {
  lineId: string;
  currentMonthly: number;
  optimisedMonthly: number;
  recommendedModelId: string;
  /** Savings in USD per month, in the order the levers were applied */
  savingsByLever: Record<LeverName, number>;
  reason: string;
}