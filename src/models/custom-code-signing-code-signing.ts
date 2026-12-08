import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateChainSchema, type CertificateChain } from "./certificate-chain.js";
import { signatureSchema, type Signature } from "./signature.js";

export type CustomCodeSigningCodeSigning = {
  signature?: Signature;
  certificateChain?: CertificateChain;
  hashAlgorithm?: string;
  signatureAlgorithm?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customCodeSigningCodeSigningSchema: Schema<CustomCodeSigningCodeSigning> =
  s.object<CustomCodeSigningCodeSigning>(
    {
      signature: s.optional(s.lazy(() => signatureSchema)),
      certificateChain: s.optional(s.lazy(() => certificateChainSchema)),
      hashAlgorithm: s.optional(s.string()),
      signatureAlgorithm: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
