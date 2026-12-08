import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exponentialRateAwsIoTOtaUpdatesApiInternalSchema,
  exponentialRateAwsIoTOtaUpdatesApiSchema,
  type ExponentialRateAwsIoTOtaUpdatesApi,
} from "./exponential-rate-aws-io-tota-updates-api.js";

export type AwsJobExecutionsRolloutConfigOtaUpdateInfo = {
  maximumPerMinute?: number;
  exponentialRate?: ExponentialRateAwsIoTOtaUpdatesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const awsJobExecutionsRolloutConfigOtaUpdateInfoProperties: s.Shape<AwsJobExecutionsRolloutConfigOtaUpdateInfo> =
  {
    maximumPerMinute: s.optional(s.int()),
    exponentialRate: s.optional(s.lazy(() => exponentialRateAwsIoTOtaUpdatesApiInternalSchema)),
  };

export const awsJobExecutionsRolloutConfigOtaUpdateInfoInternalSchema: Schema<AwsJobExecutionsRolloutConfigOtaUpdateInfo> =
  s.object<AwsJobExecutionsRolloutConfigOtaUpdateInfo>(awsJobExecutionsRolloutConfigOtaUpdateInfoProperties, {
    additionalProperties: s.json(),
  });

export const awsJobExecutionsRolloutConfigOtaUpdateInfoSchema: Schema<AwsJobExecutionsRolloutConfigOtaUpdateInfo> =
  s.lazySchema(() =>
    s.object<AwsJobExecutionsRolloutConfigOtaUpdateInfo>(
      {
        ...awsJobExecutionsRolloutConfigOtaUpdateInfoProperties,
        maximumPerMinute: s.optional(s.int().check(s.gte(1), s.lte(1000))),
        exponentialRate: s.optional(s.lazy(() => exponentialRateAwsIoTOtaUpdatesApiSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
