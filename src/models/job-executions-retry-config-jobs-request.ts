import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retryCriteriaInternalSchema, retryCriteriaSchema, type RetryCriteria } from "./retry-criteria.js";

/**
 * The configuration that determines how many retries are allowed for each failure type for a job.
 */
export type JobExecutionsRetryConfigJobsRequest = {
  criteriaList?: RetryCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobExecutionsRetryConfigJobsRequestProperties: s.Shape<JobExecutionsRetryConfigJobsRequest> = {
  criteriaList: s.optional(s.array(s.lazy(() => retryCriteriaInternalSchema))),
};

export const jobExecutionsRetryConfigJobsRequestInternalSchema: Schema<JobExecutionsRetryConfigJobsRequest> =
  s.object<JobExecutionsRetryConfigJobsRequest>(jobExecutionsRetryConfigJobsRequestProperties, {
    additionalProperties: s.json(),
  });

export const jobExecutionsRetryConfigJobsRequestSchema: Schema<JobExecutionsRetryConfigJobsRequest> =
  s.lazySchema(() =>
    s.object<JobExecutionsRetryConfigJobsRequest>(
      {
        ...jobExecutionsRetryConfigJobsRequestProperties,
        criteriaList: s.optional(
          s.array(s.lazy(() => retryCriteriaSchema)).check(s.minLength(1), s.maxLength(2)),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
