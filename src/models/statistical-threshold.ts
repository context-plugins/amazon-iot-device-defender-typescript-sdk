import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * A statistical ranking (percentile) that indicates a threshold value by which a behavior is
 * determined to be in compliance or in violation of the behavior.
 */
export type StatisticalThreshold = {
  statistic?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const statisticalThresholdProperties: s.Shape<StatisticalThreshold> = {
  statistic: s.optional(s.string()),
};

export const statisticalThresholdInternalSchema: Schema<StatisticalThreshold> =
  s.object<StatisticalThreshold>(statisticalThresholdProperties, { additionalProperties: s.json() });

export const statisticalThresholdSchema: Schema<StatisticalThreshold> = s.lazySchema(() =>
  s.object<StatisticalThreshold>(
    {
      ...statisticalThresholdProperties,
      statistic: s.optional(
        s.string().check(s.pattern("(p0|p0\\.1|p0\\.01|p1|p10|p50|p90|p99|p99\\.9|p99\\.99|p100)")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
