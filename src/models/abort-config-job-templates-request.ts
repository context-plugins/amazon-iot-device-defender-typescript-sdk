import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abortCriteriaInternalSchema, abortCriteriaSchema, type AbortCriteria } from "./abort-criteria.js";

/** The criteria that determine when and how a job abort takes place. */
export type AbortConfigJobTemplatesRequest = {
  criteriaList?: AbortCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const abortConfigJobTemplatesRequestProperties: s.Shape<AbortConfigJobTemplatesRequest> = {
  criteriaList: s.optional(s.array(s.lazy(() => abortCriteriaInternalSchema))),
};

export const abortConfigJobTemplatesRequestInternalSchema: Schema<AbortConfigJobTemplatesRequest> =
  s.object<AbortConfigJobTemplatesRequest>(abortConfigJobTemplatesRequestProperties, {
    additionalProperties: s.json(),
  });

export const abortConfigJobTemplatesRequestSchema: Schema<AbortConfigJobTemplatesRequest> = s.lazySchema(() =>
  s.object<AbortConfigJobTemplatesRequest>(
    {
      ...abortConfigJobTemplatesRequestProperties,
      criteriaList: s.optional(s.array(s.lazy(() => abortCriteriaSchema)).check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);
