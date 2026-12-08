import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DimensionType = {
  TopicFilter: "TOPIC_FILTER",
} as const;
export type DimensionType = (typeof DimensionType)[keyof typeof DimensionType] | (string & {});

export const dimensionTypeSchema: EnumSchema<DimensionType> = s.enumOf<DimensionType>(DimensionType);
