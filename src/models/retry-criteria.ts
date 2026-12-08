import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  retryableFailureTypeRetryCriteriaSchema,
  type RetryableFailureTypeRetryCriteria,
} from "./retryable-failure-type-retry-criteria.js";

/** The criteria that determines how many retries are allowed for each failure type for a job. */
export type RetryCriteria = {
  failureType: RetryableFailureTypeRetryCriteria;
  numberOfRetries: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const retryCriteriaProperties: s.Shape<RetryCriteria> = {
  failureType: retryableFailureTypeRetryCriteriaSchema,
  numberOfRetries: s.int(),
};

export const retryCriteriaInternalSchema: Schema<RetryCriteria> = s.object<RetryCriteria>(
  retryCriteriaProperties,
  { additionalProperties: s.json() },
);

export const retryCriteriaSchema: Schema<RetryCriteria> = s.lazySchema(() =>
  s.object<RetryCriteria>(
    {
      ...retryCriteriaProperties,
      numberOfRetries: s.int().check(s.gte(0), s.lte(10)),
    },
    { additionalProperties: s.json() },
  ),
);
