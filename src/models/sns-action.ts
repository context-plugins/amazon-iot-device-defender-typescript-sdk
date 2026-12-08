import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messageFormatVariantHgqnrcSchema,
  type MessageFormatVariantHgqnrc,
} from "./message-format-variant-hgqnrc.js";

/** Describes an action to publish to an Amazon SNS topic. */
export type SnsAction = {
  targetArn: string;
  roleArn: string;
  messageFormat?: MessageFormatVariantHgqnrc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snsActionSchema: Schema<SnsAction> = s.object<SnsAction>(
  {
    targetArn: s.string(),
    roleArn: s.string(),
    messageFormat: s.optional(s.lazy(() => messageFormatVariantHgqnrcSchema)),
  },
  { additionalProperties: s.json() },
);
