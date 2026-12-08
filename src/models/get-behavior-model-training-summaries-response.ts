import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  behaviorModelTrainingSummaryInternalSchema,
  behaviorModelTrainingSummarySchema,
  type BehaviorModelTrainingSummary,
} from "./behavior-model-training-summary.js";

export type GetBehaviorModelTrainingSummariesResponse = {
  summaries?: BehaviorModelTrainingSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getBehaviorModelTrainingSummariesResponseProperties: s.Shape<GetBehaviorModelTrainingSummariesResponse> =
  {
    summaries: s.optional(s.array(s.lazy(() => behaviorModelTrainingSummaryInternalSchema))),
    nextToken: s.optional(s.string()),
  };

export const getBehaviorModelTrainingSummariesResponseInternalSchema: Schema<GetBehaviorModelTrainingSummariesResponse> =
  s.object<GetBehaviorModelTrainingSummariesResponse>(getBehaviorModelTrainingSummariesResponseProperties, {
    additionalProperties: s.json(),
  });

export const getBehaviorModelTrainingSummariesResponseSchema: Schema<GetBehaviorModelTrainingSummariesResponse> =
  s.lazySchema(() =>
    s.object<GetBehaviorModelTrainingSummariesResponse>(
      {
        ...getBehaviorModelTrainingSummariesResponseProperties,
        summaries: s.optional(s.array(s.lazy(() => behaviorModelTrainingSummarySchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
