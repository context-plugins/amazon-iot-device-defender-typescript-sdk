import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retryCriteriaInternalSchema, retryCriteriaSchema, type RetryCriteria } from "./retry-criteria.js";

export type JobExecutionsRetryConfigJob = {
  criteriaList: RetryCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobExecutionsRetryConfigJobProperties: s.Shape<JobExecutionsRetryConfigJob> = {
  criteriaList: s.array(s.lazy(() => retryCriteriaInternalSchema)),
};

export const jobExecutionsRetryConfigJobInternalSchema: Schema<JobExecutionsRetryConfigJob> =
  s.object<JobExecutionsRetryConfigJob>(jobExecutionsRetryConfigJobProperties, {
    additionalProperties: s.json(),
  });

export const jobExecutionsRetryConfigJobSchema: Schema<JobExecutionsRetryConfigJob> = s.lazySchema(() =>
  s.object<JobExecutionsRetryConfigJob>(
    {
      ...jobExecutionsRetryConfigJobProperties,
      criteriaList: s.array(s.lazy(() => retryCriteriaSchema)).check(s.minLength(1), s.maxLength(2)),
    },
    { additionalProperties: s.json() },
  ),
);
