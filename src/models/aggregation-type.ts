import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregationTypeNameAggregationTypeSchema,
  type AggregationTypeNameAggregationType,
} from "./aggregation-type-name-aggregation-type.js";

/** The type of aggregation queries. */
export type AggregationType = {
  name: AggregationTypeNameAggregationType;
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const aggregationTypeProperties: s.Shape<AggregationType> = {
  name: aggregationTypeNameAggregationTypeSchema,
  values: s.optional(s.array(s.string())),
};

export const aggregationTypeInternalSchema: Schema<AggregationType> = s.object<AggregationType>(
  aggregationTypeProperties,
  { additionalProperties: s.json() },
);

export const aggregationTypeSchema: Schema<AggregationType> = s.lazySchema(() =>
  s.object<AggregationType>(
    {
      ...aggregationTypeProperties,
      values: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(12), s.pattern("[a-zA-Z0-9]+"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
