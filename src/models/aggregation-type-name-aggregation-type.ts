import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the aggregation type. */
export const AggregationTypeNameAggregationType = {
  Statistics: "Statistics",
  Percentiles: "Percentiles",
  Cardinality: "Cardinality",
} as const;
export type AggregationTypeNameAggregationType =
  | (typeof AggregationTypeNameAggregationType)[keyof typeof AggregationTypeNameAggregationType]
  | (string & {});

export const aggregationTypeNameAggregationTypeSchema: EnumSchema<AggregationTypeNameAggregationType> =
  s.enumOf<AggregationTypeNameAggregationType>(AggregationTypeNameAggregationType);
