import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Sends message data to an IoT Analytics channel. */
export type IotAnalyticsAction = {
  channelArn?: string;
  channelName?: string;
  batchMode?: boolean;
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iotAnalyticsActionSchema: Schema<IotAnalyticsAction> = s.object<IotAnalyticsAction>(
  {
    channelArn: s.optional(s.string()),
    channelName: s.optional(s.string()),
    batchMode: s.optional(s.boolean()),
    roleArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
