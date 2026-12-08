import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimestampWithValue = {
  value: string;
  unit: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestampWithValueSchema: Schema<TimestampWithValue> = s.object<TimestampWithValue>(
  {
    value: s.string(),
    unit: s.string(),
  },
  { additionalProperties: s.json() },
);
