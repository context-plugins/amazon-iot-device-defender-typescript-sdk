import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Allows you to define a criteria to initiate the increase in rate of rollout for a job. */
export type RateIncreaseCriteria = {
  numberOfNotifiedThings?: number;
  numberOfSucceededThings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const rateIncreaseCriteriaProperties: s.Shape<RateIncreaseCriteria> = {
  numberOfNotifiedThings: s.optional(s.int()),
  numberOfSucceededThings: s.optional(s.int()),
};

export const rateIncreaseCriteriaInternalSchema: Schema<RateIncreaseCriteria> =
  s.object<RateIncreaseCriteria>(rateIncreaseCriteriaProperties, { additionalProperties: s.json() });

export const rateIncreaseCriteriaSchema: Schema<RateIncreaseCriteria> = s.lazySchema(() =>
  s.object<RateIncreaseCriteria>(
    {
      ...rateIncreaseCriteriaProperties,
      numberOfNotifiedThings: s.optional(s.int().check(s.gte(1))),
      numberOfSucceededThings: s.optional(s.int().check(s.gte(1))),
    },
    { additionalProperties: s.json() },
  ),
);
