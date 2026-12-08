import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes the certificate chain being used when code signing a file. */
export type CodeSigningCertificateChain = {
  certificateName?: string;
  inlineDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeSigningCertificateChainSchema: Schema<CodeSigningCertificateChain> =
  s.object<CodeSigningCertificateChain>(
    {
      certificateName: s.optional(s.string()),
      inlineDocument: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
