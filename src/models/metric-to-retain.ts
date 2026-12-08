import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metricDimensionVariantPhuotoInternalSchema,
  metricDimensionVariantPhuotoSchema,
  type MetricDimensionVariantPhuoto,
} from "./metric-dimension-variant-phuoto.js";

/** The metric you want to retain. Dimensions are optional. */
export type MetricToRetain = {
  metric: string;
  metricDimension?: MetricDimensionVariantPhuoto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const metricToRetainProperties: s.Shape<MetricToRetain> = {
  metric: s.string(),
  metricDimension: s.optional(s.lazy(() => metricDimensionVariantPhuotoInternalSchema)),
};

export const metricToRetainInternalSchema: Schema<MetricToRetain> = s.object<MetricToRetain>(
  metricToRetainProperties,
  { additionalProperties: s.json() },
);

export const metricToRetainSchema: Schema<MetricToRetain> = s.lazySchema(() =>
  s.object<MetricToRetain>(
    {
      ...metricToRetainProperties,
      metricDimension: s.optional(s.lazy(() => metricDimensionVariantPhuotoSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
