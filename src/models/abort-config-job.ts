import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abortCriteriaInternalSchema, abortCriteriaSchema, type AbortCriteria } from "./abort-criteria.js";

export type AbortConfigJob = {
  criteriaList: AbortCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const abortConfigJobProperties: s.Shape<AbortConfigJob> = {
  criteriaList: s.array(s.lazy(() => abortCriteriaInternalSchema)),
};

export const abortConfigJobInternalSchema: Schema<AbortConfigJob> = s.object<AbortConfigJob>(
  abortConfigJobProperties,
  { additionalProperties: s.json() },
);

export const abortConfigJobSchema: Schema<AbortConfigJob> = s.lazySchema(() =>
  s.object<AbortConfigJob>(
    {
      ...abortConfigJobProperties,
      criteriaList: s.array(s.lazy(() => abortCriteriaSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
