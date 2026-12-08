import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines how the <code>dimensionValues</code> of a dimension are interpreted. For example, for
 * dimension type TOPIC_FILTER, the <code>IN</code> operator, a message will be counted only if its
 * topic matches one of the topic filters. With <code>NOT_IN</code> operator, a message will be
 * counted only if it doesn't match any of the topic filters. The operator is optional: if it's not
 * provided (is <code>null</code>), it will be interpreted as <code>IN</code>.
 */
export const DimensionValueOperatorMetricDimension = {
  In: "IN",
  NotIn: "NOT_IN",
} as const;
export type DimensionValueOperatorMetricDimension =
  | (typeof DimensionValueOperatorMetricDimension)[keyof typeof DimensionValueOperatorMetricDimension]
  | (string & {});

export const dimensionValueOperatorMetricDimensionSchema: EnumSchema<DimensionValueOperatorMetricDimension> =
  s.enumOf<DimensionValueOperatorMetricDimension>(DimensionValueOperatorMetricDimension);
