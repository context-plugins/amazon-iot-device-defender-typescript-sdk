import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the dimension. */
export const DimensionTypeVariantEljifm = {
  TopicFilter: "TOPIC_FILTER",
} as const;
export type DimensionTypeVariantEljifm =
  | (typeof DimensionTypeVariantEljifm)[keyof typeof DimensionTypeVariantEljifm]
  | (string & {});

export const dimensionTypeVariantEljifmSchema: EnumSchema<DimensionTypeVariantEljifm> =
  s.enumOf<DimensionTypeVariantEljifm>(DimensionTypeVariantEljifm);
