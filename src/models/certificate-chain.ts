import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CertificateChain = {
  certificateName?: string;
  inlineDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateChainSchema: Schema<CertificateChain> = s.object<CertificateChain>(
  {
    certificateName: s.optional(s.string()),
    inlineDocument: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
