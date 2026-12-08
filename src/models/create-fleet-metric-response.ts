import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFleetMetricResponse = {
  metricName?: string;
  metricArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createFleetMetricResponseProperties: s.Shape<CreateFleetMetricResponse> = {
  metricName: s.optional(s.string()),
  metricArn: s.optional(s.string()),
};

export const createFleetMetricResponseInternalSchema: Schema<CreateFleetMetricResponse> =
  s.object<CreateFleetMetricResponse>(createFleetMetricResponseProperties, {
    additionalProperties: s.json(),
  });

export const createFleetMetricResponseSchema: Schema<CreateFleetMetricResponse> = s.lazySchema(() =>
  s.object<CreateFleetMetricResponse>(
    {
      ...createFleetMetricResponseProperties,
      metricName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_\\-\\.]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
