import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retryCriteriaInternalSchema, retryCriteriaSchema, type RetryCriteria } from "./retry-criteria.js";

/**
 * The configuration that determines how many retries are allowed for each failure type for a job.
 */
export type JobExecutionsRetryConfigJobTemplatesRequest = {
  criteriaList?: RetryCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobExecutionsRetryConfigJobTemplatesRequestProperties: s.Shape<JobExecutionsRetryConfigJobTemplatesRequest> =
  {
    criteriaList: s.optional(s.array(s.lazy(() => retryCriteriaInternalSchema))),
  };

export const jobExecutionsRetryConfigJobTemplatesRequestInternalSchema: Schema<JobExecutionsRetryConfigJobTemplatesRequest> =
  s.object<JobExecutionsRetryConfigJobTemplatesRequest>(
    jobExecutionsRetryConfigJobTemplatesRequestProperties,
    { additionalProperties: s.json() },
  );

export const jobExecutionsRetryConfigJobTemplatesRequestSchema: Schema<JobExecutionsRetryConfigJobTemplatesRequest> =
  s.lazySchema(() =>
    s.object<JobExecutionsRetryConfigJobTemplatesRequest>(
      {
        ...jobExecutionsRetryConfigJobTemplatesRequestProperties,
        criteriaList: s.optional(
          s.array(s.lazy(() => retryCriteriaSchema)).check(s.minLength(1), s.maxLength(2)),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
