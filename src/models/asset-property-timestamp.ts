import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An asset property timestamp entry containing the following information. */
export type AssetPropertyTimestamp = {
  timeInSeconds: string;
  offsetInNanos?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetPropertyTimestampSchema: Schema<AssetPropertyTimestamp> = s.object<AssetPropertyTimestamp>(
  {
    timeInSeconds: s.string(),
    offsetInNanos: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
