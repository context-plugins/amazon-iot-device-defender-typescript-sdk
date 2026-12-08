import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDatumInternalSchema, metricDatumSchema, type MetricDatum } from "./metric-datum.js";

export type ListMetricValuesResponse = {
  metricDatumList?: MetricDatum[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listMetricValuesResponseProperties: s.Shape<ListMetricValuesResponse> = {
  metricDatumList: s.optional(s.array(s.lazy(() => metricDatumInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listMetricValuesResponseInternalSchema: Schema<ListMetricValuesResponse> =
  s.object<ListMetricValuesResponse>(listMetricValuesResponseProperties, { additionalProperties: s.json() });

export const listMetricValuesResponseSchema: Schema<ListMetricValuesResponse> = s.lazySchema(() =>
  s.object<ListMetricValuesResponse>(
    {
      ...listMetricValuesResponseProperties,
      metricDatumList: s.optional(s.array(s.lazy(() => metricDatumSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
