import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exponentialRateAwsIoTOtaUpdatesApiInternalSchema,
  exponentialRateAwsIoTOtaUpdatesApiSchema,
  type ExponentialRateAwsIoTOtaUpdatesApi,
} from "./exponential-rate-aws-io-tota-updates-api.js";

/** Configuration for the rollout of OTA updates. */
export type AwsJobExecutionsRolloutConfig = {
  maximumPerMinute?: number;
  exponentialRate?: ExponentialRateAwsIoTOtaUpdatesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const awsJobExecutionsRolloutConfigProperties: s.Shape<AwsJobExecutionsRolloutConfig> = {
  maximumPerMinute: s.optional(s.int()),
  exponentialRate: s.optional(s.lazy(() => exponentialRateAwsIoTOtaUpdatesApiInternalSchema)),
};

export const awsJobExecutionsRolloutConfigInternalSchema: Schema<AwsJobExecutionsRolloutConfig> =
  s.object<AwsJobExecutionsRolloutConfig>(awsJobExecutionsRolloutConfigProperties, {
    additionalProperties: s.json(),
  });

export const awsJobExecutionsRolloutConfigSchema: Schema<AwsJobExecutionsRolloutConfig> = s.lazySchema(() =>
  s.object<AwsJobExecutionsRolloutConfig>(
    {
      ...awsJobExecutionsRolloutConfigProperties,
      maximumPerMinute: s.optional(s.int().check(s.gte(1), s.lte(1000))),
      exponentialRate: s.optional(s.lazy(() => exponentialRateAwsIoTOtaUpdatesApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
