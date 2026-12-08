import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Metadata attributes of the time series that are written in each measure record. */
export type TimestreamDimension = {
  name: string;
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestreamDimensionSchema: Schema<TimestreamDimension> = s.object<TimestreamDimension>(
  {
    name: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
