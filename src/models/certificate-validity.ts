import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** When the certificate is valid. */
export type CertificateValidity = {
  notBefore?: Date;
  notAfter?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateValiditySchema: Schema<CertificateValidity> = s.object<CertificateValidity>(
  {
    notBefore: s.optional(s.dateTime()),
    notAfter: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
