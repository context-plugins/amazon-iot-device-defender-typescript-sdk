import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobStatusJobSummarySchema, type JobStatusJobSummary } from "./job-status-job-summary.js";
import {
  targetSelectionVariantWqgwhaSchema,
  type TargetSelectionVariantWqgwha,
} from "./target-selection-variant-wqgwha.js";

/** The job summary. */
export type JobSummary = {
  jobArn?: string;
  jobId?: string;
  thingGroupId?: string;
  targetSelection?: TargetSelectionVariantWqgwha;
  status?: JobStatusJobSummary;
  createdAt?: Date;
  lastUpdatedAt?: Date;
  completedAt?: Date;
  isConcurrent?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobSummaryProperties: s.Shape<JobSummary> = {
  jobArn: s.optional(s.string()),
  jobId: s.optional(s.string()),
  thingGroupId: s.optional(s.string()),
  targetSelection: s.optional(s.lazy(() => targetSelectionVariantWqgwhaSchema)),
  status: s.optional(s.lazy(() => jobStatusJobSummarySchema)),
  createdAt: s.optional(s.dateTime()),
  lastUpdatedAt: s.optional(s.dateTime()),
  completedAt: s.optional(s.dateTime()),
  isConcurrent: s.optional(s.boolean()),
};

export const jobSummaryInternalSchema: Schema<JobSummary> = s.object<JobSummary>(jobSummaryProperties, {
  additionalProperties: s.json(),
});

export const jobSummarySchema: Schema<JobSummary> = s.lazySchema(() =>
  s.object<JobSummary>(
    {
      ...jobSummaryProperties,
      jobId: s.optional(s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+"))),
      thingGroupId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9\\-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
