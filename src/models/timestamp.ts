import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Timestamp = {
  timeInSeconds: string;
  offsetInNanos?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestampSchema: Schema<Timestamp> = s.object<Timestamp>(
  {
    timeInSeconds: s.string(),
    offsetInNanos: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
