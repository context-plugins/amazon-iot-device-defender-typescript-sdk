import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListCustomMetricsResponse = {
  metricNames?: string[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCustomMetricsResponseProperties: s.Shape<ListCustomMetricsResponse> = {
  metricNames: s.optional(s.array(s.string())),
  nextToken: s.optional(s.string()),
};

export const listCustomMetricsResponseInternalSchema: Schema<ListCustomMetricsResponse> =
  s.object<ListCustomMetricsResponse>(listCustomMetricsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listCustomMetricsResponseSchema: Schema<ListCustomMetricsResponse> = s.lazySchema(() =>
  s.object<ListCustomMetricsResponse>(
    {
      ...listCustomMetricsResponseProperties,
      metricNames: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
