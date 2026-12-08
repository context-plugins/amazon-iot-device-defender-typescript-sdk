import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSummaryInternalSchema, jobSummarySchema, type JobSummary } from "./job-summary.js";

export type ListJobsResponse = {
  jobs?: JobSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listJobsResponseProperties: s.Shape<ListJobsResponse> = {
  jobs: s.optional(s.array(s.lazy(() => jobSummaryInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listJobsResponseInternalSchema: Schema<ListJobsResponse> = s.object<ListJobsResponse>(
  listJobsResponseProperties,
  { additionalProperties: s.json() },
);

export const listJobsResponseSchema: Schema<ListJobsResponse> = s.lazySchema(() =>
  s.object<ListJobsResponse>(
    {
      ...listJobsResponseProperties,
      jobs: s.optional(s.array(s.lazy(() => jobSummarySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
