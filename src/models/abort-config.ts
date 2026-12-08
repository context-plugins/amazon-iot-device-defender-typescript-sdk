import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abortCriteriaInternalSchema, abortCriteriaSchema, type AbortCriteria } from "./abort-criteria.js";

/** The criteria that determine when and how a job abort takes place. */
export type AbortConfig = {
  criteriaList: AbortCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const abortConfigProperties: s.Shape<AbortConfig> = {
  criteriaList: s.array(s.lazy(() => abortCriteriaInternalSchema)),
};

export const abortConfigInternalSchema: Schema<AbortConfig> = s.object<AbortConfig>(abortConfigProperties, {
  additionalProperties: s.json(),
});

export const abortConfigSchema: Schema<AbortConfig> = s.lazySchema(() =>
  s.object<AbortConfig>(
    {
      ...abortConfigProperties,
      criteriaList: s.array(s.lazy(() => abortCriteriaSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
