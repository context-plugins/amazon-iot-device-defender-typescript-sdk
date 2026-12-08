import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rateIncreaseCriteriaVariantVenyxpInternalSchema,
  rateIncreaseCriteriaVariantVenyxpSchema,
  type RateIncreaseCriteriaVariantVenyxp,
} from "./rate-increase-criteria-variant-venyxp.js";

export type ExponentialRateAwsIoTOtaUpdatesApi = {
  baseRatePerMinute: number;
  incrementFactor: number;
  rateIncreaseCriteria: RateIncreaseCriteriaVariantVenyxp;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const exponentialRateAwsIoTOtaUpdatesApiProperties: s.Shape<ExponentialRateAwsIoTOtaUpdatesApi> = {
  baseRatePerMinute: s.int(),
  incrementFactor: s.float64(),
  rateIncreaseCriteria: rateIncreaseCriteriaVariantVenyxpInternalSchema,
};

export const exponentialRateAwsIoTOtaUpdatesApiInternalSchema: Schema<ExponentialRateAwsIoTOtaUpdatesApi> =
  s.object<ExponentialRateAwsIoTOtaUpdatesApi>(exponentialRateAwsIoTOtaUpdatesApiProperties, {
    additionalProperties: s.json(),
  });

export const exponentialRateAwsIoTOtaUpdatesApiSchema: Schema<ExponentialRateAwsIoTOtaUpdatesApi> =
  s.lazySchema(() =>
    s.object<ExponentialRateAwsIoTOtaUpdatesApi>(
      {
        ...exponentialRateAwsIoTOtaUpdatesApiProperties,
        baseRatePerMinute: s.int().check(s.gte(1), s.lte(1000)),
        rateIncreaseCriteria: rateIncreaseCriteriaVariantVenyxpSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
