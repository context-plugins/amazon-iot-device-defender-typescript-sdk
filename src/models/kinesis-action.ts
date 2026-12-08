import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes an action to write data to an Amazon Kinesis stream. */
export type KinesisAction = {
  roleArn: string;
  streamName: string;
  partitionKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisActionSchema: Schema<KinesisAction> = s.object<KinesisAction>(
  {
    roleArn: s.string(),
    streamName: s.string(),
    partitionKey: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
