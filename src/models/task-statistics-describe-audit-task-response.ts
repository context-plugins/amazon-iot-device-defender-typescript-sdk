import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskStatisticsDescribeAuditTaskResponse = {
  totalChecks?: number;
  inProgressChecks?: number;
  waitingForDataCollectionChecks?: number;
  compliantChecks?: number;
  nonCompliantChecks?: number;
  failedChecks?: number;
  canceledChecks?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskStatisticsDescribeAuditTaskResponseSchema: Schema<TaskStatisticsDescribeAuditTaskResponse> =
  s.object<TaskStatisticsDescribeAuditTaskResponse>(
    {
      totalChecks: s.optional(s.int()),
      inProgressChecks: s.optional(s.int()),
      waitingForDataCollectionChecks: s.optional(s.int()),
      compliantChecks: s.optional(s.int()),
      nonCompliantChecks: s.optional(s.int()),
      failedChecks: s.optional(s.int()),
      canceledChecks: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
