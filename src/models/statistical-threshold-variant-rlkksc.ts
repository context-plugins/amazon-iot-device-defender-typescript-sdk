import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatisticalThresholdVariantRlkksc = {
  statistic?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const statisticalThresholdVariantRlkkscProperties: s.Shape<StatisticalThresholdVariantRlkksc> = {
  statistic: s.optional(s.string()),
};

export const statisticalThresholdVariantRlkkscInternalSchema: Schema<StatisticalThresholdVariantRlkksc> =
  s.object<StatisticalThresholdVariantRlkksc>(statisticalThresholdVariantRlkkscProperties, {
    additionalProperties: s.json(),
  });

export const statisticalThresholdVariantRlkkscSchema: Schema<StatisticalThresholdVariantRlkksc> =
  s.lazySchema(() =>
    s.object<StatisticalThresholdVariantRlkksc>(
      {
        ...statisticalThresholdVariantRlkkscProperties,
        statistic: s.optional(
          s.string().check(s.pattern("(p0|p0\\.1|p0\\.01|p1|p10|p50|p90|p99|p99\\.9|p99\\.99|p100)")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
