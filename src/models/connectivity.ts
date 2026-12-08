import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Connectivity = {
  connected?: boolean;
  timestamp?: number;
  disconnectReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectivitySchema: Schema<Connectivity> = s.object<Connectivity>(
  {
    connected: s.optional(s.boolean()),
    timestamp: s.optional(s.int()),
    disconnectReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
