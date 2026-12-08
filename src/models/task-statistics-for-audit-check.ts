import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Provides summary counts of how many tasks for findings are in a particular state. This
 * information is included in the response from DescribeAuditMitigationActionsTask.
 */
export type TaskStatisticsForAuditCheck = {
  totalFindingsCount?: number;
  failedFindingsCount?: number;
  succeededFindingsCount?: number;
  skippedFindingsCount?: number;
  canceledFindingsCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskStatisticsForAuditCheckSchema: Schema<TaskStatisticsForAuditCheck> =
  s.object<TaskStatisticsForAuditCheck>(
    {
      totalFindingsCount: s.optional(s.int()),
      failedFindingsCount: s.optional(s.int()),
      succeededFindingsCount: s.optional(s.int()),
      skippedFindingsCount: s.optional(s.int()),
      canceledFindingsCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
