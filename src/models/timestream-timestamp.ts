import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Describes how to interpret an application-defined timestamp value from an MQTT message payload
 * and the precision of that value.
 */
export type TimestreamTimestamp = {
  value: string;
  unit: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestreamTimestampSchema: Schema<TimestreamTimestamp> = s.object<TimestreamTimestamp>(
  {
    value: s.string(),
    unit: s.string(),
  },
  { additionalProperties: s.json() },
);
