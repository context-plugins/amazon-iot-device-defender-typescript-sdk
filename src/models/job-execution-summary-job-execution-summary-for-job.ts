import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobExecutionStatusJobExecutionSummarySchema,
  type JobExecutionStatusJobExecutionSummary,
} from "./job-execution-status-job-execution-summary.js";

export type JobExecutionSummaryJobExecutionSummaryForJob = {
  status?: JobExecutionStatusJobExecutionSummary;
  queuedAt?: Date;
  startedAt?: Date;
  lastUpdatedAt?: Date;
  executionNumber?: number;
  retryAttempt?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobExecutionSummaryJobExecutionSummaryForJobSchema: Schema<JobExecutionSummaryJobExecutionSummaryForJob> =
  s.object<JobExecutionSummaryJobExecutionSummaryForJob>(
    {
      status: s.optional(s.lazy(() => jobExecutionStatusJobExecutionSummarySchema)),
      queuedAt: s.optional(s.dateTime()),
      startedAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      executionNumber: s.optional(s.int()),
      retryAttempt: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
