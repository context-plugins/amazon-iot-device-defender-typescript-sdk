import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  abortActionAbortCriteriaSchema,
  type AbortActionAbortCriteria,
} from "./abort-action-abort-criteria.js";
import {
  jobExecutionFailureTypeAbortCriteriaSchema,
  type JobExecutionFailureTypeAbortCriteria,
} from "./job-execution-failure-type-abort-criteria.js";

/** The criteria that determine when and how a job abort takes place. */
export type AbortCriteria = {
  failureType: JobExecutionFailureTypeAbortCriteria;
  action: AbortActionAbortCriteria;
  thresholdPercentage: number;
  minNumberOfExecutedThings: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const abortCriteriaProperties: s.Shape<AbortCriteria> = {
  failureType: jobExecutionFailureTypeAbortCriteriaSchema,
  action: abortActionAbortCriteriaSchema,
  thresholdPercentage: s.float64(),
  minNumberOfExecutedThings: s.int(),
};

export const abortCriteriaInternalSchema: Schema<AbortCriteria> = s.object<AbortCriteria>(
  abortCriteriaProperties,
  { additionalProperties: s.json() },
);

export const abortCriteriaSchema: Schema<AbortCriteria> = s.lazySchema(() =>
  s.object<AbortCriteria>(
    {
      ...abortCriteriaProperties,
      thresholdPercentage: s.float64().check(s.lte(100)),
      minNumberOfExecutedThings: s.int().check(s.gte(1)),
    },
    { additionalProperties: s.json() },
  ),
);
