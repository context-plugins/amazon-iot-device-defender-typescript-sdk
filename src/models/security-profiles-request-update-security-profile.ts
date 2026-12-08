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

export type SecurityProfilesRequestUpdateSecurityProfile = {
  /** A description of the security profile. */
  securityProfileDescription?: string;
  /** Specifies the behaviors that, when violated by a device (thing), cause an alert. */
  behaviors?: BehaviorAwsIoTSecurityProfilesApi[];
  /** Where the alerts are sent. (Alerts are always sent to the console.) */
  alertTargets?: Record<string, AlertTarget>;
  /**
   * <p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i>
   * </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any
   * metric used in the profile's <code>behaviors</code>, but it is also retained for any metric
   * specified here. Can be used with custom metrics; cannot be used with dimensions.</p>
   */
  additionalMetricsToRetain?: string[];
  /**
   * A list of metrics whose data is retained (stored). By default, data is retained for any metric
   * used in the profile's behaviors, but it is also retained for any metric specified here. Can be
   * used with custom metrics; cannot be used with dimensions.
   */
  additionalMetricsToRetainV2?: MetricToRetain[];
  /**
   * If true, delete all <code>behaviors</code> defined for this security profile. If any
   * <code>behaviors</code> are defined in the current invocation, an exception occurs.
   */
  deleteBehaviors?: boolean;
  /**
   * If true, delete all <code>alertTargets</code> defined for this security profile. If any
   * <code>alertTargets</code> are defined in the current invocation, an exception occurs.
   */
  deleteAlertTargets?: boolean;
  /**
   * If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile.
   * If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an
   * exception occurs.
   */
  deleteAdditionalMetricsToRetain?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const securityProfilesRequestUpdateSecurityProfileProperties: s.Shape<SecurityProfilesRequestUpdateSecurityProfile> =
  {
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
    deleteBehaviors: s.optional(s.boolean()),
    deleteAlertTargets: s.optional(s.boolean()),
    deleteAdditionalMetricsToRetain: s.optional(s.boolean()),
  };

export const securityProfilesRequestUpdateSecurityProfileInternalSchema: Schema<SecurityProfilesRequestUpdateSecurityProfile> =
  s.object<SecurityProfilesRequestUpdateSecurityProfile>(
    securityProfilesRequestUpdateSecurityProfileProperties,
    { additionalProperties: s.json() },
  );

export const securityProfilesRequestUpdateSecurityProfileSchema: Schema<SecurityProfilesRequestUpdateSecurityProfile> =
  s.lazySchema(() =>
    s.object<SecurityProfilesRequestUpdateSecurityProfile>(
      {
        ...securityProfilesRequestUpdateSecurityProfileProperties,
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
      },
      { additionalProperties: s.json() },
    ),
  );
