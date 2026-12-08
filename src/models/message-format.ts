import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MessageFormat = {
  Raw: "RAW",
  Json: "JSON",
} as const;
export type MessageFormat = (typeof MessageFormat)[keyof typeof MessageFormat] | (string & {});

export const messageFormatSchema: EnumSchema<MessageFormat> = s.enumOf<MessageFormat>(MessageFormat);
