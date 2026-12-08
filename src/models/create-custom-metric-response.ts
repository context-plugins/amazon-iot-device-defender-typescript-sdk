import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCustomMetricResponse = {
  metricName?: string;
  metricArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createCustomMetricResponseProperties: s.Shape<CreateCustomMetricResponse> = {
  metricName: s.optional(s.string()),
  metricArn: s.optional(s.string()),
};

export const createCustomMetricResponseInternalSchema: Schema<CreateCustomMetricResponse> =
  s.object<CreateCustomMetricResponse>(createCustomMetricResponseProperties, {
    additionalProperties: s.json(),
  });

export const createCustomMetricResponseSchema: Schema<CreateCustomMetricResponse> = s.lazySchema(() =>
  s.object<CreateCustomMetricResponse>(
    {
      ...createCustomMetricResponseProperties,
      metricName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
