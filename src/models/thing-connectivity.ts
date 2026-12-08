import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The connectivity status of the thing. */
export type ThingConnectivity = {
  connected?: boolean;
  timestamp?: number;
  disconnectReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingConnectivitySchema: Schema<ThingConnectivity> = s.object<ThingConnectivity>(
  {
    connected: s.optional(s.boolean()),
    timestamp: s.optional(s.int()),
    disconnectReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
