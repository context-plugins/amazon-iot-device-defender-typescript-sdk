import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dimensionValueOperatorMetricDimensionSchema,
  type DimensionValueOperatorMetricDimension,
} from "./dimension-value-operator-metric-dimension.js";

/** The dimension of a metric. */
export type MetricDimension = {
  dimensionName: string;
  operator?: DimensionValueOperatorMetricDimension;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const metricDimensionProperties: s.Shape<MetricDimension> = {
  dimensionName: s.string(),
  operator: s.optional(s.lazy(() => dimensionValueOperatorMetricDimensionSchema)),
};

export const metricDimensionInternalSchema: Schema<MetricDimension> = s.object<MetricDimension>(
  metricDimensionProperties,
  { additionalProperties: s.json() },
);

export const metricDimensionSchema: Schema<MetricDimension> = s.lazySchema(() =>
  s.object<MetricDimension>(
    {
      ...metricDimensionProperties,
      dimensionName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
    },
    { additionalProperties: s.json() },
  ),
);
