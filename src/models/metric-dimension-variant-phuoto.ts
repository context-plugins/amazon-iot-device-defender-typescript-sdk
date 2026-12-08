import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dimensionValueOperatorMetricDimensionSchema,
  type DimensionValueOperatorMetricDimension,
} from "./dimension-value-operator-metric-dimension.js";

export type MetricDimensionVariantPhuoto = {
  dimensionName: string;
  operator?: DimensionValueOperatorMetricDimension;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const metricDimensionVariantPhuotoProperties: s.Shape<MetricDimensionVariantPhuoto> = {
  dimensionName: s.string(),
  operator: s.optional(s.lazy(() => dimensionValueOperatorMetricDimensionSchema)),
};

export const metricDimensionVariantPhuotoInternalSchema: Schema<MetricDimensionVariantPhuoto> =
  s.object<MetricDimensionVariantPhuoto>(metricDimensionVariantPhuotoProperties, {
    additionalProperties: s.json(),
  });

export const metricDimensionVariantPhuotoSchema: Schema<MetricDimensionVariantPhuoto> = s.lazySchema(() =>
  s.object<MetricDimensionVariantPhuoto>(
    {
      ...metricDimensionVariantPhuotoProperties,
      dimensionName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
    },
    { additionalProperties: s.json() },
  ),
);
