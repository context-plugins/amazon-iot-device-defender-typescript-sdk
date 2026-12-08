import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregationTypeFleetMetricRequestInternalSchema,
  aggregationTypeFleetMetricRequestSchema,
  type AggregationTypeFleetMetricRequest,
} from "./aggregation-type-fleet-metric-request.js";
import { unitFleetMetricRequestSchema, type UnitFleetMetricRequest } from "./unit-fleet-metric-request.js";

export type FleetMetricRequestUpdateFleetMetric = {
  /** The search query string. */
  queryString?: string;
  /** The type of aggregation queries. */
  aggregationType?: AggregationTypeFleetMetricRequest;
  /**
   * The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be
   * multiple of 60.
   */
  period?: number;
  /** The field to aggregate. */
  aggregationField?: string;
  /** The description of the fleet metric. */
  description?: string;
  /** The version of the query. */
  queryVersion?: string;
  /** The name of the index to search. */
  indexName: string;
  /**
   * Used to support unit transformation such as milliseconds to seconds. The unit must be supported
   * by <a
   * href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW
   * metric</a>.
   */
  unit?: UnitFleetMetricRequest;
  /** The expected version of the fleet metric record in the registry. */
  expectedVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fleetMetricRequestUpdateFleetMetricProperties: s.Shape<FleetMetricRequestUpdateFleetMetric> = {
  queryString: s.optional(s.string()),
  aggregationType: s.optional(s.lazy(() => aggregationTypeFleetMetricRequestInternalSchema)),
  period: s.optional(s.int()),
  aggregationField: s.optional(s.string()),
  description: s.optional(s.string()),
  queryVersion: s.optional(s.string()),
  indexName: s.string(),
  unit: s.optional(s.lazy(() => unitFleetMetricRequestSchema)),
  expectedVersion: s.optional(s.int()),
};

export const fleetMetricRequestUpdateFleetMetricInternalSchema: Schema<FleetMetricRequestUpdateFleetMetric> =
  s.object<FleetMetricRequestUpdateFleetMetric>(fleetMetricRequestUpdateFleetMetricProperties, {
    additionalProperties: s.json(),
  });

export const fleetMetricRequestUpdateFleetMetricSchema: Schema<FleetMetricRequestUpdateFleetMetric> =
  s.lazySchema(() =>
    s.object<FleetMetricRequestUpdateFleetMetric>(
      {
        ...fleetMetricRequestUpdateFleetMetricProperties,
        queryString: s.optional(s.string().check(s.minLength(1))),
        aggregationType: s.optional(s.lazy(() => aggregationTypeFleetMetricRequestSchema)),
        period: s.optional(s.int().check(s.gte(60), s.lte(86400))),
        aggregationField: s.optional(s.string().check(s.minLength(1))),
        description: s.optional(s.string().check(s.maxLength(1024), s.pattern("[\\p{Graph}\\x20]*"))),
        indexName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      },
      { additionalProperties: s.json() },
    ),
  );
