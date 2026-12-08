import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retryCriteriaInternalSchema, retryCriteriaSchema, type RetryCriteria } from "./retry-criteria.js";

export type JobExecutionsRetryConfigDescribeJobTemplateResponse = {
  criteriaList: RetryCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobExecutionsRetryConfigDescribeJobTemplateResponseProperties: s.Shape<JobExecutionsRetryConfigDescribeJobTemplateResponse> =
  {
    criteriaList: s.array(s.lazy(() => retryCriteriaInternalSchema)),
  };

export const jobExecutionsRetryConfigDescribeJobTemplateResponseInternalSchema: Schema<JobExecutionsRetryConfigDescribeJobTemplateResponse> =
  s.object<JobExecutionsRetryConfigDescribeJobTemplateResponse>(
    jobExecutionsRetryConfigDescribeJobTemplateResponseProperties,
    { additionalProperties: s.json() },
  );

export const jobExecutionsRetryConfigDescribeJobTemplateResponseSchema: Schema<JobExecutionsRetryConfigDescribeJobTemplateResponse> =
  s.lazySchema(() =>
    s.object<JobExecutionsRetryConfigDescribeJobTemplateResponse>(
      {
        ...jobExecutionsRetryConfigDescribeJobTemplateResponseProperties,
        criteriaList: s.array(s.lazy(() => retryCriteriaSchema)).check(s.minLength(1), s.maxLength(2)),
      },
      { additionalProperties: s.json() },
    ),
  );
