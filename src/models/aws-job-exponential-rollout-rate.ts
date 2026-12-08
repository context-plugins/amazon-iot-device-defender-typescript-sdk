import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rateIncreaseCriteriaVariantVenyxpInternalSchema,
  rateIncreaseCriteriaVariantVenyxpSchema,
  type RateIncreaseCriteriaVariantVenyxp,
} from "./rate-increase-criteria-variant-venyxp.js";

/**
 * The rate of increase for a job rollout. This parameter allows you to define an exponential rate
 * increase for a job rollout.
 */
export type AwsJobExponentialRolloutRate = {
  baseRatePerMinute: number;
  incrementFactor: number;
  rateIncreaseCriteria: RateIncreaseCriteriaVariantVenyxp;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const awsJobExponentialRolloutRateProperties: s.Shape<AwsJobExponentialRolloutRate> = {
  baseRatePerMinute: s.int(),
  incrementFactor: s.float64(),
  rateIncreaseCriteria: rateIncreaseCriteriaVariantVenyxpInternalSchema,
};

export const awsJobExponentialRolloutRateInternalSchema: Schema<AwsJobExponentialRolloutRate> =
  s.object<AwsJobExponentialRolloutRate>(awsJobExponentialRolloutRateProperties, {
    additionalProperties: s.json(),
  });

export const awsJobExponentialRolloutRateSchema: Schema<AwsJobExponentialRolloutRate> = s.lazySchema(() =>
  s.object<AwsJobExponentialRolloutRate>(
    {
      ...awsJobExponentialRolloutRateProperties,
      baseRatePerMinute: s.int().check(s.gte(1), s.lte(1000)),
      rateIncreaseCriteria: rateIncreaseCriteriaVariantVenyxpSchema,
    },
    { additionalProperties: s.json() },
  ),
);
