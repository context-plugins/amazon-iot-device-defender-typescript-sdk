import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retryCriteriaInternalSchema, retryCriteriaSchema, type RetryCriteria } from "./retry-criteria.js";

/**
 * The configuration that determines how many retries are allowed for each failure type for a job.
 */
export type JobExecutionsRetryConfig = {
  criteriaList: RetryCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobExecutionsRetryConfigProperties: s.Shape<JobExecutionsRetryConfig> = {
  criteriaList: s.array(s.lazy(() => retryCriteriaInternalSchema)),
};

export const jobExecutionsRetryConfigInternalSchema: Schema<JobExecutionsRetryConfig> =
  s.object<JobExecutionsRetryConfig>(jobExecutionsRetryConfigProperties, { additionalProperties: s.json() });

export const jobExecutionsRetryConfigSchema: Schema<JobExecutionsRetryConfig> = s.lazySchema(() =>
  s.object<JobExecutionsRetryConfig>(
    {
      ...jobExecutionsRetryConfigProperties,
      criteriaList: s.array(s.lazy(() => retryCriteriaSchema)).check(s.minLength(1), s.maxLength(2)),
    },
    { additionalProperties: s.json() },
  ),
);
