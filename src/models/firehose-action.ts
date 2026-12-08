import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes an action that writes data to an Amazon Kinesis Firehose stream. */
export type FirehoseAction = {
  roleArn: string;
  deliveryStreamName: string;
  separator?: string;
  batchMode?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const firehoseActionProperties: s.Shape<FirehoseAction> = {
  roleArn: s.string(),
  deliveryStreamName: s.string(),
  separator: s.optional(s.string()),
  batchMode: s.optional(s.boolean()),
};

export const firehoseActionInternalSchema: Schema<FirehoseAction> = s.object<FirehoseAction>(
  firehoseActionProperties,
  { additionalProperties: s.json() },
);

export const firehoseActionSchema: Schema<FirehoseAction> = s.lazySchema(() =>
  s.object<FirehoseAction>(
    {
      ...firehoseActionProperties,
      separator: s.optional(s.string().check(s.pattern("([\\n\\t])|(\\r\\n)|(,)"))),
    },
    { additionalProperties: s.json() },
  ),
);
