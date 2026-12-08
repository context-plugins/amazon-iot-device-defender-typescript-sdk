import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The name and ARN of a fleet metric. */
export type FleetMetricNameAndArn = {
  metricName?: string;
  metricArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fleetMetricNameAndArnProperties: s.Shape<FleetMetricNameAndArn> = {
  metricName: s.optional(s.string()),
  metricArn: s.optional(s.string()),
};

export const fleetMetricNameAndArnInternalSchema: Schema<FleetMetricNameAndArn> =
  s.object<FleetMetricNameAndArn>(fleetMetricNameAndArnProperties, { additionalProperties: s.json() });

export const fleetMetricNameAndArnSchema: Schema<FleetMetricNameAndArn> = s.lazySchema(() =>
  s.object<FleetMetricNameAndArn>(
    {
      ...fleetMetricNameAndArnProperties,
      metricName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_\\-\\.]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
