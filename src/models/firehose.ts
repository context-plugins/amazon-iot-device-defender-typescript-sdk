import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Firehose = {
  roleArn: string;
  deliveryStreamName: string;
  separator?: string;
  batchMode?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const firehoseProperties: s.Shape<Firehose> = {
  roleArn: s.string(),
  deliveryStreamName: s.string(),
  separator: s.optional(s.string()),
  batchMode: s.optional(s.boolean()),
};

export const firehoseInternalSchema: Schema<Firehose> = s.object<Firehose>(firehoseProperties, {
  additionalProperties: s.json(),
});

export const firehoseSchema: Schema<Firehose> = s.lazySchema(() =>
  s.object<Firehose>(
    {
      ...firehoseProperties,
      separator: s.optional(s.string().check(s.pattern("([\\n\\t])|(\\r\\n)|(,)"))),
    },
    { additionalProperties: s.json() },
  ),
);
