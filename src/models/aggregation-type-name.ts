import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AggregationTypeName = {
  Statistics: "Statistics",
  Percentiles: "Percentiles",
  Cardinality: "Cardinality",
} as const;
export type AggregationTypeName =
  | (typeof AggregationTypeName)[keyof typeof AggregationTypeName]
  | (string & {});

export const aggregationTypeNameSchema: EnumSchema<AggregationTypeName> =
  s.enumOf<AggregationTypeName>(AggregationTypeName);
