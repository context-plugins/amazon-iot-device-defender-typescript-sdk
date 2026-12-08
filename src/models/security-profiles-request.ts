import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alertTargetInternalSchema, alertTargetSchema, type AlertTarget } from "./alert-target.js";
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
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type SecurityProfilesRequest = {
  /** A description of the security profile. */
  securityProfileDescription?: string;
  /** Specifies the behaviors that, when violated by a device (thing), cause an alert. */
  behaviors?: BehaviorAwsIoTSecurityProfilesApi[];
  /**
   * Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.)
   * Alerts are generated when a device (thing) violates a behavior.
   */
  alertTargets?: Record<string, AlertTarget>;
  /**
   * <p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i>
   * </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any
   * metric used in the profile's <code>behaviors</code>, but it is also retained for any metric
   * specified here. Can be used with custom metrics; cannot be used with dimensions.</p>
   */
  additionalMetricsToRetain?: string[];
  /**
   * A list of metrics whose data is retained (stored). By default, data is retained for any metric
   * used in the profile's <code>behaviors</code>, but it is also retained for any metric specified
   * here. Can be used with custom metrics; cannot be used with dimensions.
   */
  additionalMetricsToRetainV2?: MetricToRetain[];
  /** Metadata that can be used to manage the security profile. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const securityProfilesRequestProperties: s.Shape<SecurityProfilesRequest> = {
  securityProfileDescription: s.optional(s.string()),
  behaviors: s.optional(s.array(s.lazy(() => behaviorAwsIoTSecurityProfilesApiInternalSchema))),
  alertTargets: s.optional(
    s.record(
      s.string(),
      s.lazy(() => alertTargetInternalSchema),
    ),
  ),
  additionalMetricsToRetain: s.optional(s.array(s.string())),
  additionalMetricsToRetainV2: s.optional(s.array(s.lazy(() => metricToRetainInternalSchema))),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
};

export const securityProfilesRequestInternalSchema: Schema<SecurityProfilesRequest> =
  s.object<SecurityProfilesRequest>(securityProfilesRequestProperties, { additionalProperties: s.json() });

export const securityProfilesRequestSchema: Schema<SecurityProfilesRequest> = s.lazySchema(() =>
  s.object<SecurityProfilesRequest>(
    {
      ...securityProfilesRequestProperties,
      securityProfileDescription: s.optional(
        s.string().check(s.maxLength(1000), s.pattern("[\\p{Graph}\\x20]*")),
      ),
      behaviors: s.optional(
        s.array(s.lazy(() => behaviorAwsIoTSecurityProfilesApiSchema)).check(s.maxLength(100)),
      ),
      alertTargets: s.optional(
        s.record(
          s.string(),
          s.lazy(() => alertTargetSchema),
        ),
      ),
      additionalMetricsToRetainV2: s.optional(s.array(s.lazy(() => metricToRetainSchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
