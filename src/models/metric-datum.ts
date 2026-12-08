import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { valueInternalSchema, valueSchema, type Value } from "./value.js";

/** A metric. */
export type MetricDatum = {
  timestamp?: Date;
  value?: Value;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const metricDatumProperties: s.Shape<MetricDatum> = {
  timestamp: s.optional(s.dateTime()),
  value: s.optional(s.lazy(() => valueInternalSchema)),
};

export const metricDatumInternalSchema: Schema<MetricDatum> = s.object<MetricDatum>(metricDatumProperties, {
  additionalProperties: s.json(),
});

export const metricDatumSchema: Schema<MetricDatum> = s.lazySchema(() =>
  s.object<MetricDatum>(
    {
      ...metricDatumProperties,
      value: s.optional(s.lazy(() => valueSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
