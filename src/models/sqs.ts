import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Sqs = {
  roleArn: string;
  queueUrl: string;
  useBase64?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sqsSchema: Schema<Sqs> = s.object<Sqs>(
  {
    roleArn: s.string(),
    queueUrl: s.string(),
    useBase64: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
