import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abortCriteriaInternalSchema, abortCriteriaSchema, type AbortCriteria } from "./abort-criteria.js";

/** The criteria that determine when and how a job abort takes place. */
export type AbortConfigJobsRequest = {
  criteriaList?: AbortCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const abortConfigJobsRequestProperties: s.Shape<AbortConfigJobsRequest> = {
  criteriaList: s.optional(s.array(s.lazy(() => abortCriteriaInternalSchema))),
};

export const abortConfigJobsRequestInternalSchema: Schema<AbortConfigJobsRequest> =
  s.object<AbortConfigJobsRequest>(abortConfigJobsRequestProperties, { additionalProperties: s.json() });

export const abortConfigJobsRequestSchema: Schema<AbortConfigJobsRequest> = s.lazySchema(() =>
  s.object<AbortConfigJobsRequest>(
    {
      ...abortConfigJobsRequestProperties,
      criteriaList: s.optional(s.array(s.lazy(() => abortCriteriaSchema)).check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);
