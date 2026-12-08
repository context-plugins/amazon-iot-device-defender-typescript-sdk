import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes the signature for a file. */
export type CodeSigningSignature = {
  inlineDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeSigningSignatureSchema: Schema<CodeSigningSignature> = s.object<CodeSigningSignature>(
  {
    inlineDocument: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
