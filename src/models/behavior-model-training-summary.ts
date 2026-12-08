import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modelStatusBehaviorModelTrainingSummarySchema,
  type ModelStatusBehaviorModelTrainingSummary,
} from "./model-status-behavior-model-training-summary.js";

/** The summary of an ML Detect behavior model. */
export type BehaviorModelTrainingSummary = {
  securityProfileName?: string;
  behaviorName?: string;
  trainingDataCollectionStartDate?: Date;
  modelStatus?: ModelStatusBehaviorModelTrainingSummary;
  datapointsCollectionPercentage?: number;
  lastModelRefreshDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const behaviorModelTrainingSummaryProperties: s.Shape<BehaviorModelTrainingSummary> = {
  securityProfileName: s.optional(s.string()),
  behaviorName: s.optional(s.string()),
  trainingDataCollectionStartDate: s.optional(s.dateTime()),
  modelStatus: s.optional(s.lazy(() => modelStatusBehaviorModelTrainingSummarySchema)),
  datapointsCollectionPercentage: s.optional(s.float64()),
  lastModelRefreshDate: s.optional(s.dateTime()),
};

export const behaviorModelTrainingSummaryInternalSchema: Schema<BehaviorModelTrainingSummary> =
  s.object<BehaviorModelTrainingSummary>(behaviorModelTrainingSummaryProperties, {
    additionalProperties: s.json(),
  });

export const behaviorModelTrainingSummarySchema: Schema<BehaviorModelTrainingSummary> = s.lazySchema(() =>
  s.object<BehaviorModelTrainingSummary>(
    {
      ...behaviorModelTrainingSummaryProperties,
      securityProfileName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      behaviorName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      datapointsCollectionPercentage: s.optional(s.float64().check(s.gte(0), s.lte(100))),
    },
    { additionalProperties: s.json() },
  ),
);
