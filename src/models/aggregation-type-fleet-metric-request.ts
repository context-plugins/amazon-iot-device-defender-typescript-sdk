import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregationTypeNameAggregationTypeSchema,
  type AggregationTypeNameAggregationType,
} from "./aggregation-type-name-aggregation-type.js";

/** The type of aggregation queries. */
export type AggregationTypeFleetMetricRequest = {
  name?: AggregationTypeNameAggregationType;
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const aggregationTypeFleetMetricRequestProperties: s.Shape<AggregationTypeFleetMetricRequest> = {
  name: s.optional(s.lazy(() => aggregationTypeNameAggregationTypeSchema)),
  values: s.optional(s.array(s.string())),
};

export const aggregationTypeFleetMetricRequestInternalSchema: Schema<AggregationTypeFleetMetricRequest> =
  s.object<AggregationTypeFleetMetricRequest>(aggregationTypeFleetMetricRequestProperties, {
    additionalProperties: s.json(),
  });

export const aggregationTypeFleetMetricRequestSchema: Schema<AggregationTypeFleetMetricRequest> =
  s.lazySchema(() =>
    s.object<AggregationTypeFleetMetricRequest>(
      {
        ...aggregationTypeFleetMetricRequestProperties,
        values: s.optional(
          s.array(s.string().check(s.minLength(1), s.maxLength(12), s.pattern("[a-zA-Z0-9]+"))),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
