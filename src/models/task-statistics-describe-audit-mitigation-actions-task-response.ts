import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  taskStatisticsForAuditCheckSchema,
  type TaskStatisticsForAuditCheck,
} from "./task-statistics-for-audit-check.js";

export type TaskStatisticsDescribeAuditMitigationActionsTaskResponse = {
  totalFindingsCount?: number;
  failedFindingsCount?: number;
  succeededFindingsCount?: number;
  skippedFindingsCount?: number;
  canceledFindingsCount?: number;
  /**
   * Provides summary counts of how many tasks for findings are in a particular state. This
   * information is included in the response from DescribeAuditMitigationActionsTask.
   */
  additionalProperties?: Record<string, TaskStatisticsForAuditCheck>;
};

export const taskStatisticsDescribeAuditMitigationActionsTaskResponseSchema: Schema<TaskStatisticsDescribeAuditMitigationActionsTaskResponse> =
  s.object<TaskStatisticsDescribeAuditMitigationActionsTaskResponse>(
    {
      totalFindingsCount: s.optional(s.int()),
      failedFindingsCount: s.optional(s.int()),
      succeededFindingsCount: s.optional(s.int()),
      skippedFindingsCount: s.optional(s.int()),
      canceledFindingsCount: s.optional(s.int()),
    },
    { additionalProperties: taskStatisticsForAuditCheckSchema },
  );
