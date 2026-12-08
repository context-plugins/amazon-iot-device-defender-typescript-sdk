import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alertTargetsInternalSchema, alertTargetsSchema, type AlertTargets } from "./alert-targets.js";
import {
  behaviorAwsIoTSecurityProfilesApiInternalSchema,
  behaviorAwsIoTSecurityProfilesApiSchema,
  type BehaviorAwsIoTSecurityProfilesApi,
} from "./behavior-aws-io-tsecurity-profiles-api.js";
import {
  metricToRetainInternalSchema,
  metricToRetainSchema,
  type MetricToRetain,
} from "./metric-to-retain.js";

export type DescribeSecurityProfileResponse = {
  securityProfileName?: string;
  securityProfileArn?: string;
  securityProfileDescription?: string;
  behaviors?: BehaviorAwsIoTSecurityProfilesApi[];
  alertTargets?: AlertTargets;
  additionalMetricsToRetain?: string[];
  additionalMetricsToRetainV2?: MetricToRetain[];
  version?: number;
  creationDate?: Date;
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeSecurityProfileResponseProperties: s.Shape<DescribeSecurityProfileResponse> = {
  securityProfileName: s.optional(s.string()),
  securityProfileArn: s.optional(s.string()),
  securityProfileDescription: s.optional(s.string()),
  behaviors: s.optional(s.array(s.lazy(() => behaviorAwsIoTSecurityProfilesApiInternalSchema))),
  alertTargets: s.optional(s.lazy(() => alertTargetsInternalSchema)),
  additionalMetricsToRetain: s.optional(s.array(s.string())),
  additionalMetricsToRetainV2: s.optional(s.array(s.lazy(() => metricToRetainInternalSchema))),
  version: s.optional(s.int()),
  creationDate: s.optional(s.dateTime()),
  lastModifiedDate: s.optional(s.dateTime()),
};

export const describeSecurityProfileResponseInternalSchema: Schema<DescribeSecurityProfileResponse> =
  s.object<DescribeSecurityProfileResponse>(describeSecurityProfileResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeSecurityProfileResponseSchema: Schema<DescribeSecurityProfileResponse> = s.lazySchema(
  () =>
    s.object<DescribeSecurityProfileResponse>(
      {
        ...describeSecurityProfileResponseProperties,
        securityProfileName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        ),
        securityProfileDescription: s.optional(
          s.string().check(s.maxLength(1000), s.pattern("[\\p{Graph}\\x20]*")),
        ),
        behaviors: s.optional(
          s.array(s.lazy(() => behaviorAwsIoTSecurityProfilesApiSchema)).check(s.maxLength(100)),
        ),
        alertTargets: s.optional(s.lazy(() => alertTargetsSchema)),
        additionalMetricsToRetainV2: s.optional(s.array(s.lazy(() => metricToRetainSchema))),
      },
      { additionalProperties: s.json() },
    ),
);
