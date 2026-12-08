import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rateIncreaseCriteriaVariantVenyxpInternalSchema,
  rateIncreaseCriteriaVariantVenyxpSchema,
  type RateIncreaseCriteriaVariantVenyxp,
} from "./rate-increase-criteria-variant-venyxp.js";

export type ExponentialRate = {
  baseRatePerMinute: number;
  incrementFactor: number;
  rateIncreaseCriteria: RateIncreaseCriteriaVariantVenyxp;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const exponentialRateProperties: s.Shape<ExponentialRate> = {
  baseRatePerMinute: s.int(),
  incrementFactor: s.float64(),
  rateIncreaseCriteria: rateIncreaseCriteriaVariantVenyxpInternalSchema,
};

export const exponentialRateInternalSchema: Schema<ExponentialRate> = s.object<ExponentialRate>(
  exponentialRateProperties,
  { additionalProperties: s.json() },
);

export const exponentialRateSchema: Schema<ExponentialRate> = s.lazySchema(() =>
  s.object<ExponentialRate>(
    {
      ...exponentialRateProperties,
      baseRatePerMinute: s.int().check(s.gte(1), s.lte(1000)),
      incrementFactor: s.float64().check(s.gte(1.1), s.lte(5)),
      rateIncreaseCriteria: rateIncreaseCriteriaVariantVenyxpSchema,
    },
    { additionalProperties: s.json() },
  ),
);
