import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes an action to publish data to an Amazon SQS queue. */
export type SqsAction = {
  roleArn: string;
  queueUrl: string;
  useBase64?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sqsActionSchema: Schema<SqsAction> = s.object<SqsAction>(
  {
    roleArn: s.string(),
    queueUrl: s.string(),
    useBase64: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
