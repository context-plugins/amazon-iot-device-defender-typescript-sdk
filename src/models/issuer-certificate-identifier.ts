import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The certificate issuer indentifier. */
export type IssuerCertificateIdentifier = {
  issuerCertificateSubject?: string;
  issuerId?: string;
  issuerCertificateSerialNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const issuerCertificateIdentifierProperties: s.Shape<IssuerCertificateIdentifier> = {
  issuerCertificateSubject: s.optional(s.string()),
  issuerId: s.optional(s.string()),
  issuerCertificateSerialNumber: s.optional(s.string()),
};

export const issuerCertificateIdentifierInternalSchema: Schema<IssuerCertificateIdentifier> =
  s.object<IssuerCertificateIdentifier>(issuerCertificateIdentifierProperties, {
    additionalProperties: s.json(),
  });

export const issuerCertificateIdentifierSchema: Schema<IssuerCertificateIdentifier> = s.lazySchema(() =>
  s.object<IssuerCertificateIdentifier>(
    {
      ...issuerCertificateIdentifierProperties,
      issuerCertificateSubject: s.optional(
        s.string().check(s.maxLength(1000), s.pattern("[\\p{Graph}\\x20]*")),
      ),
      issuerId: s.optional(s.string().check(s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+"))),
      issuerCertificateSerialNumber: s.optional(
        s.string().check(s.maxLength(20), s.pattern("[a-fA-F0-9:]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
