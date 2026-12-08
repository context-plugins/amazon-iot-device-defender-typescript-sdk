import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Signature = {
  inlineDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signatureSchema: Schema<Signature> = s.object<Signature>(
  {
    inlineDocument: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
