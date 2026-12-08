import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsJobAbortCriteriaAbortActionAwsJobAbortCriteriaSchema,
  type AwsJobAbortCriteriaAbortActionAwsJobAbortCriteria,
} from "./aws-job-abort-criteria-abort-action-aws-job-abort-criteria.js";
import {
  awsJobAbortCriteriaFailureTypeAwsJobAbortCriteriaSchema,
  type AwsJobAbortCriteriaFailureTypeAwsJobAbortCriteria,
} from "./aws-job-abort-criteria-failure-type-aws-job-abort-criteria.js";

/** The criteria that determine when and how a job abort takes place. */
export type AwsJobAbortCriteria = {
  failureType: AwsJobAbortCriteriaFailureTypeAwsJobAbortCriteria;
  action: AwsJobAbortCriteriaAbortActionAwsJobAbortCriteria;
  thresholdPercentage: number;
  minNumberOfExecutedThings: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const awsJobAbortCriteriaProperties: s.Shape<AwsJobAbortCriteria> = {
  failureType: awsJobAbortCriteriaFailureTypeAwsJobAbortCriteriaSchema,
  action: awsJobAbortCriteriaAbortActionAwsJobAbortCriteriaSchema,
  thresholdPercentage: s.float64(),
  minNumberOfExecutedThings: s.int(),
};

export const awsJobAbortCriteriaInternalSchema: Schema<AwsJobAbortCriteria> = s.object<AwsJobAbortCriteria>(
  awsJobAbortCriteriaProperties,
  { additionalProperties: s.json() },
);

export const awsJobAbortCriteriaSchema: Schema<AwsJobAbortCriteria> = s.lazySchema(() =>
  s.object<AwsJobAbortCriteria>(
    {
      ...awsJobAbortCriteriaProperties,
      thresholdPercentage: s.float64().check(s.lte(100)),
      minNumberOfExecutedThings: s.int().check(s.gte(1)),
    },
    { additionalProperties: s.json() },
  ),
);
