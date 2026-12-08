import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RateIncreaseCriteriaVariantVenyxp = {
  numberOfNotifiedThings?: number;
  numberOfSucceededThings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const rateIncreaseCriteriaVariantVenyxpProperties: s.Shape<RateIncreaseCriteriaVariantVenyxp> = {
  numberOfNotifiedThings: s.optional(s.int()),
  numberOfSucceededThings: s.optional(s.int()),
};

export const rateIncreaseCriteriaVariantVenyxpInternalSchema: Schema<RateIncreaseCriteriaVariantVenyxp> =
  s.object<RateIncreaseCriteriaVariantVenyxp>(rateIncreaseCriteriaVariantVenyxpProperties, {
    additionalProperties: s.json(),
  });

export const rateIncreaseCriteriaVariantVenyxpSchema: Schema<RateIncreaseCriteriaVariantVenyxp> =
  s.lazySchema(() =>
    s.object<RateIncreaseCriteriaVariantVenyxp>(
      {
        ...rateIncreaseCriteriaVariantVenyxpProperties,
        numberOfNotifiedThings: s.optional(s.int().check(s.gte(1))),
        numberOfSucceededThings: s.optional(s.int().check(s.gte(1))),
      },
      { additionalProperties: s.json() },
    ),
  );
