import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the behavior model. */
export const ModelStatusBehaviorModelTrainingSummary = {
  PendingBuild: "PENDING_BUILD",
  Active: "ACTIVE",
  Expired: "EXPIRED",
} as const;
export type ModelStatusBehaviorModelTrainingSummary =
  | (typeof ModelStatusBehaviorModelTrainingSummary)[keyof typeof ModelStatusBehaviorModelTrainingSummary]
  | (string & {});

export const modelStatusBehaviorModelTrainingSummarySchema: EnumSchema<ModelStatusBehaviorModelTrainingSummary> =
  s.enumOf<ModelStatusBehaviorModelTrainingSummary>(ModelStatusBehaviorModelTrainingSummary);
