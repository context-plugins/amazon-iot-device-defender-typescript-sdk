import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rateIncreaseCriteriaVariantVenyxpInternalSchema,
  rateIncreaseCriteriaVariantVenyxpSchema,
  type RateIncreaseCriteriaVariantVenyxp,
} from "./rate-increase-criteria-variant-venyxp.js";

/** Allows you to create an exponential rate of rollout for a job. */
export type ExponentialRolloutRate = {
  baseRatePerMinute: number;
  incrementFactor: number;
  rateIncreaseCriteria: RateIncreaseCriteriaVariantVenyxp;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const exponentialRolloutRateProperties: s.Shape<ExponentialRolloutRate> = {
  baseRatePerMinute: s.int(),
  incrementFactor: s.float64(),
  rateIncreaseCriteria: rateIncreaseCriteriaVariantVenyxpInternalSchema,
};

export const exponentialRolloutRateInternalSchema: Schema<ExponentialRolloutRate> =
  s.object<ExponentialRolloutRate>(exponentialRolloutRateProperties, { additionalProperties: s.json() });

export const exponentialRolloutRateSchema: Schema<ExponentialRolloutRate> = s.lazySchema(() =>
  s.object<ExponentialRolloutRate>(
    {
      ...exponentialRolloutRateProperties,
      baseRatePerMinute: s.int().check(s.gte(1), s.lte(1000)),
      incrementFactor: s.float64().check(s.gte(1.1), s.lte(5)),
      rateIncreaseCriteria: rateIncreaseCriteriaVariantVenyxpSchema,
    },
    { additionalProperties: s.json() },
  ),
);
