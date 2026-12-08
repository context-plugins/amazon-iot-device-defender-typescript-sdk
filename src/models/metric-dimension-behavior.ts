import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dimensionValueOperatorMetricDimensionSchema,
  type DimensionValueOperatorMetricDimension,
} from "./dimension-value-operator-metric-dimension.js";

export type MetricDimensionBehavior = {
  dimensionName: string;
  operator?: DimensionValueOperatorMetricDimension;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const metricDimensionBehaviorProperties: s.Shape<MetricDimensionBehavior> = {
  dimensionName: s.string(),
  operator: s.optional(s.lazy(() => dimensionValueOperatorMetricDimensionSchema)),
};

export const metricDimensionBehaviorInternalSchema: Schema<MetricDimensionBehavior> =
  s.object<MetricDimensionBehavior>(metricDimensionBehaviorProperties, { additionalProperties: s.json() });

export const metricDimensionBehaviorSchema: Schema<MetricDimensionBehavior> = s.lazySchema(() =>
  s.object<MetricDimensionBehavior>(
    {
      ...metricDimensionBehaviorProperties,
      dimensionName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
    },
    { additionalProperties: s.json() },
  ),
);
