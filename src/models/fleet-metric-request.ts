import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregationTypeFleetMetricRequestInternalSchema,
  aggregationTypeFleetMetricRequestSchema,
  type AggregationTypeFleetMetricRequest,
} from "./aggregation-type-fleet-metric-request.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";
import { unitSchema, type Unit } from "./unit.js";

export type FleetMetricRequest = {
  /** The search query string. */
  queryString: string;
  /** The type of aggregation queries. */
  aggregationType: AggregationTypeFleetMetricRequest;
  /**
   * The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be
   * multiple of 60.
   */
  period: number;
  /** The field to aggregate. */
  aggregationField: string;
  /** The fleet metric description. */
  description?: string;
  /** The query version. */
  queryVersion?: string;
  /** The name of the index to search. */
  indexName?: string;
  /**
   * Used to support unit transformation such as milliseconds to seconds. The unit must be supported
   * by <a
   * href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW
   * metric</a>. Default to null.
   */
  unit?: Unit;
  /** Metadata, which can be used to manage the fleet metric. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fleetMetricRequestProperties: s.Shape<FleetMetricRequest> = {
  queryString: s.string(),
  aggregationType: aggregationTypeFleetMetricRequestInternalSchema,
  period: s.int(),
  aggregationField: s.string(),
  description: s.optional(s.string()),
  queryVersion: s.optional(s.string()),
  indexName: s.optional(s.string()),
  unit: s.optional(s.lazy(() => unitSchema)),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
};

export const fleetMetricRequestInternalSchema: Schema<FleetMetricRequest> = s.object<FleetMetricRequest>(
  fleetMetricRequestProperties,
  { additionalProperties: s.json() },
);

export const fleetMetricRequestSchema: Schema<FleetMetricRequest> = s.lazySchema(() =>
  s.object<FleetMetricRequest>(
    {
      ...fleetMetricRequestProperties,
      queryString: s.string().check(s.minLength(1)),
      aggregationType: aggregationTypeFleetMetricRequestSchema,
      period: s.int().check(s.gte(60), s.lte(86400)),
      aggregationField: s.string().check(s.minLength(1)),
      description: s.optional(s.string().check(s.maxLength(1024), s.pattern("[\\p{Graph}\\x20]*"))),
      indexName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
