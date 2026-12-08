import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregationTypeNameAggregationTypeSchema,
  type AggregationTypeNameAggregationType,
} from "./aggregation-type-name-aggregation-type.js";

export type AggregationTypeDescribeFleetMetricResponse = {
  name: AggregationTypeNameAggregationType;
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const aggregationTypeDescribeFleetMetricResponseProperties: s.Shape<AggregationTypeDescribeFleetMetricResponse> =
  {
    name: aggregationTypeNameAggregationTypeSchema,
    values: s.optional(s.array(s.string())),
  };

export const aggregationTypeDescribeFleetMetricResponseInternalSchema: Schema<AggregationTypeDescribeFleetMetricResponse> =
  s.object<AggregationTypeDescribeFleetMetricResponse>(aggregationTypeDescribeFleetMetricResponseProperties, {
    additionalProperties: s.json(),
  });

export const aggregationTypeDescribeFleetMetricResponseSchema: Schema<AggregationTypeDescribeFleetMetricResponse> =
  s.lazySchema(() =>
    s.object<AggregationTypeDescribeFleetMetricResponse>(
      {
        ...aggregationTypeDescribeFleetMetricResponseProperties,
        values: s.optional(
          s.array(s.string().check(s.minLength(1), s.maxLength(12), s.pattern("[a-zA-Z0-9]+"))),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
