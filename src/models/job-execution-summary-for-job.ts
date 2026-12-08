import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobExecutionSummaryJobExecutionSummaryForJobSchema,
  type JobExecutionSummaryJobExecutionSummaryForJob,
} from "./job-execution-summary-job-execution-summary-for-job.js";

/** Contains a summary of information about job executions for a specific job. */
export type JobExecutionSummaryForJob = {
  thingArn?: string;
  jobExecutionSummary?: JobExecutionSummaryJobExecutionSummaryForJob;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobExecutionSummaryForJobSchema: Schema<JobExecutionSummaryForJob> =
  s.object<JobExecutionSummaryForJob>(
    {
      thingArn: s.optional(s.string()),
      jobExecutionSummary: s.optional(s.lazy(() => jobExecutionSummaryJobExecutionSummaryForJobSchema)),
    },
    { additionalProperties: s.json() },
  );
