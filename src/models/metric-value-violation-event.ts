import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricValueViolationEvent = {
  count?: number;
  cidrs?: string[];
  ports?: number[];
  number?: number;
  numbers?: number[];
  strings?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const metricValueViolationEventProperties: s.Shape<MetricValueViolationEvent> = {
  count: s.optional(s.int()),
  cidrs: s.optional(s.array(s.string())),
  ports: s.optional(s.array(s.int())),
  number: s.optional(s.float64()),
  numbers: s.optional(s.array(s.float64())),
  strings: s.optional(s.array(s.string())),
};

export const metricValueViolationEventInternalSchema: Schema<MetricValueViolationEvent> =
  s.object<MetricValueViolationEvent>(metricValueViolationEventProperties, {
    additionalProperties: s.json(),
  });

export const metricValueViolationEventSchema: Schema<MetricValueViolationEvent> = s.lazySchema(() =>
  s.object<MetricValueViolationEvent>(
    {
      ...metricValueViolationEventProperties,
      count: s.optional(s.int().check(s.gte(0))),
      cidrs: s.optional(
        s.array(s.string().check(s.minLength(2), s.maxLength(43), s.pattern("[a-fA-F0-9:\\.\\/]+"))),
      ),
      ports: s.optional(s.array(s.int().check(s.gte(0), s.lte(65535)))),
    },
    { additionalProperties: s.json() },
  ),
);
