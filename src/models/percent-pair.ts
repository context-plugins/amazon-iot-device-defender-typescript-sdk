import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes the percentile and percentile value. */
export type PercentPair = {
  percent?: number;
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const percentPairProperties: s.Shape<PercentPair> = {
  percent: s.optional(s.float64()),
  value: s.optional(s.float64()),
};

export const percentPairInternalSchema: Schema<PercentPair> = s.object<PercentPair>(percentPairProperties, {
  additionalProperties: s.json(),
});

export const percentPairSchema: Schema<PercentPair> = s.lazySchema(() =>
  s.object<PercentPair>(
    {
      ...percentPairProperties,
      percent: s.optional(s.float64().check(s.gte(0), s.lte(100))),
    },
    { additionalProperties: s.json() },
  ),
);
