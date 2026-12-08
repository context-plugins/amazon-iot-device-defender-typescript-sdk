import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CertificatesRequest = {
  /** The certificate signing request (CSR). */
  certificateSigningRequest: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const certificatesRequestProperties: s.Shape<CertificatesRequest> = {
  certificateSigningRequest: s.string(),
};

export const certificatesRequestInternalSchema: Schema<CertificatesRequest> = s.object<CertificatesRequest>(
  certificatesRequestProperties,
  { additionalProperties: s.json() },
);

export const certificatesRequestSchema: Schema<CertificatesRequest> = s.lazySchema(() =>
  s.object<CertificatesRequest>(
    {
      ...certificatesRequestProperties,
      certificateSigningRequest: s.string().check(s.minLength(1), s.maxLength(4096), s.pattern("[\\s\\S]*")),
    },
    { additionalProperties: s.json() },
  ),
);
