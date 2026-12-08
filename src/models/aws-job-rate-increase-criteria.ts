import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The criteria to initiate the increase in rate of rollout for a job. */
export type AwsJobRateIncreaseCriteria = {
  numberOfNotifiedThings?: number;
  numberOfSucceededThings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const awsJobRateIncreaseCriteriaProperties: s.Shape<AwsJobRateIncreaseCriteria> = {
  numberOfNotifiedThings: s.optional(s.int()),
  numberOfSucceededThings: s.optional(s.int()),
};

export const awsJobRateIncreaseCriteriaInternalSchema: Schema<AwsJobRateIncreaseCriteria> =
  s.object<AwsJobRateIncreaseCriteria>(awsJobRateIncreaseCriteriaProperties, {
    additionalProperties: s.json(),
  });

export const awsJobRateIncreaseCriteriaSchema: Schema<AwsJobRateIncreaseCriteria> = s.lazySchema(() =>
  s.object<AwsJobRateIncreaseCriteria>(
    {
      ...awsJobRateIncreaseCriteriaProperties,
      numberOfNotifiedThings: s.optional(s.int().check(s.gte(1))),
      numberOfSucceededThings: s.optional(s.int().check(s.gte(1))),
    },
    { additionalProperties: s.json() },
  ),
);
