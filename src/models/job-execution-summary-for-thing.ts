import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobExecutionSummaryJobExecutionSummaryForThingSchema,
  type JobExecutionSummaryJobExecutionSummaryForThing,
} from "./job-execution-summary-job-execution-summary-for-thing.js";

/** The job execution summary for a thing. */
export type JobExecutionSummaryForThing = {
  jobId?: string;
  jobExecutionSummary?: JobExecutionSummaryJobExecutionSummaryForThing;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobExecutionSummaryForThingProperties: s.Shape<JobExecutionSummaryForThing> = {
  jobId: s.optional(s.string()),
  jobExecutionSummary: s.optional(s.lazy(() => jobExecutionSummaryJobExecutionSummaryForThingSchema)),
};

export const jobExecutionSummaryForThingInternalSchema: Schema<JobExecutionSummaryForThing> =
  s.object<JobExecutionSummaryForThing>(jobExecutionSummaryForThingProperties, {
    additionalProperties: s.json(),
  });

export const jobExecutionSummaryForThingSchema: Schema<JobExecutionSummaryForThing> = s.lazySchema(() =>
  s.object<JobExecutionSummaryForThing>(
    {
      ...jobExecutionSummaryForThingProperties,
      jobId: s.optional(s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
