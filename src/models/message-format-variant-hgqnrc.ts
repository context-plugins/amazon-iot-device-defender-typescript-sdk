import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * (Optional) The message format of the message to publish. Accepted values are "JSON" and "RAW".
 * The default value of the attribute is "RAW". SNS uses this setting to determine if the payload
 * should be parsed and relevant platform-specific bits of the payload should be extracted. To read
 * more about SNS message formats, see <a
 * href="https://docs.aws.amazon.com/sns/latest/dg/json-formats.html">https://docs.aws.amazon.com/sns/latest/dg/json-formats.html</a>
 * refer to their official documentation.
 */
export const MessageFormatVariantHgqnrc = {
  Raw: "RAW",
  Json: "JSON",
} as const;
export type MessageFormatVariantHgqnrc =
  | (typeof MessageFormatVariantHgqnrc)[keyof typeof MessageFormatVariantHgqnrc]
  | (string & {});

export const messageFormatVariantHgqnrcSchema: EnumSchema<MessageFormatVariantHgqnrc> =
  s.enumOf<MessageFormatVariantHgqnrc>(MessageFormatVariantHgqnrc);
