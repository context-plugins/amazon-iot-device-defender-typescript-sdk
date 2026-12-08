import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimestampWithValueWithOptionalUnit = {
  value: string;
  unit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestampWithValueWithOptionalUnitSchema: Schema<TimestampWithValueWithOptionalUnit> =
  s.object<TimestampWithValueWithOptionalUnit>(
    {
      value: s.string(),
      unit: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
