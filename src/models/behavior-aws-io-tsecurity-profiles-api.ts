import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criteriaInternalSchema, criteriaSchema, type Criteria } from "./criteria.js";
import {
  metricDimensionVariantPhuotoInternalSchema,
  metricDimensionVariantPhuotoSchema,
  type MetricDimensionVariantPhuoto,
} from "./metric-dimension-variant-phuoto.js";

/** A Device Defender security profile behavior. */
export type BehaviorAwsIoTSecurityProfilesApi = {
  name: string;
  metric?: string;
  metricDimension?: MetricDimensionVariantPhuoto;
  criteria?: Criteria;
  suppressAlerts?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const behaviorAwsIoTSecurityProfilesApiProperties: s.Shape<BehaviorAwsIoTSecurityProfilesApi> = {
  name: s.string(),
  metric: s.optional(s.string()),
  metricDimension: s.optional(s.lazy(() => metricDimensionVariantPhuotoInternalSchema)),
  criteria: s.optional(s.lazy(() => criteriaInternalSchema)),
  suppressAlerts: s.optional(s.boolean()),
};

export const behaviorAwsIoTSecurityProfilesApiInternalSchema: Schema<BehaviorAwsIoTSecurityProfilesApi> =
  s.object<BehaviorAwsIoTSecurityProfilesApi>(behaviorAwsIoTSecurityProfilesApiProperties, {
    additionalProperties: s.json(),
  });

export const behaviorAwsIoTSecurityProfilesApiSchema: Schema<BehaviorAwsIoTSecurityProfilesApi> =
  s.lazySchema(() =>
    s.object<BehaviorAwsIoTSecurityProfilesApi>(
      {
        ...behaviorAwsIoTSecurityProfilesApiProperties,
        name: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        metricDimension: s.optional(s.lazy(() => metricDimensionVariantPhuotoSchema)),
        criteria: s.optional(s.lazy(() => criteriaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
