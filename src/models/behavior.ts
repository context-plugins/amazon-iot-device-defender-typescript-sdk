import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criteriaInternalSchema, criteriaSchema, type Criteria } from "./criteria.js";
import {
  metricDimensionBehaviorInternalSchema,
  metricDimensionBehaviorSchema,
  type MetricDimensionBehavior,
} from "./metric-dimension-behavior.js";

/** A Device Defender security profile behavior. */
export type Behavior = {
  name: string;
  metric?: string;
  metricDimension?: MetricDimensionBehavior;
  criteria?: Criteria;
  suppressAlerts?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const behaviorProperties: s.Shape<Behavior> = {
  name: s.string(),
  metric: s.optional(s.string()),
  metricDimension: s.optional(s.lazy(() => metricDimensionBehaviorInternalSchema)),
  criteria: s.optional(s.lazy(() => criteriaInternalSchema)),
  suppressAlerts: s.optional(s.boolean()),
};

export const behaviorInternalSchema: Schema<Behavior> = s.object<Behavior>(behaviorProperties, {
  additionalProperties: s.json(),
});

export const behaviorSchema: Schema<Behavior> = s.lazySchema(() =>
  s.object<Behavior>(
    {
      ...behaviorProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      metricDimension: s.optional(s.lazy(() => metricDimensionBehaviorSchema)),
      criteria: s.optional(s.lazy(() => criteriaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
