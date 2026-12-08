import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The statistics of a mitigation action task. */
export type DetectMitigationActionsTaskStatistics = {
  actionsExecuted?: number;
  actionsSkipped?: number;
  actionsFailed?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectMitigationActionsTaskStatisticsSchema: Schema<DetectMitigationActionsTaskStatistics> =
  s.object<DetectMitigationActionsTaskStatistics>(
    {
      actionsExecuted: s.optional(s.int()),
      actionsSkipped: s.optional(s.int()),
      actionsFailed: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
