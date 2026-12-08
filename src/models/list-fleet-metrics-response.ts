import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fleetMetricNameAndArnInternalSchema,
  fleetMetricNameAndArnSchema,
  type FleetMetricNameAndArn,
} from "./fleet-metric-name-and-arn.js";

export type ListFleetMetricsResponse = {
  fleetMetrics?: FleetMetricNameAndArn[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listFleetMetricsResponseProperties: s.Shape<ListFleetMetricsResponse> = {
  fleetMetrics: s.optional(s.array(s.lazy(() => fleetMetricNameAndArnInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listFleetMetricsResponseInternalSchema: Schema<ListFleetMetricsResponse> =
  s.object<ListFleetMetricsResponse>(listFleetMetricsResponseProperties, { additionalProperties: s.json() });

export const listFleetMetricsResponseSchema: Schema<ListFleetMetricsResponse> = s.lazySchema(() =>
  s.object<ListFleetMetricsResponse>(
    {
      ...listFleetMetricsResponseProperties,
      fleetMetrics: s.optional(s.array(s.lazy(() => fleetMetricNameAndArnSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
