import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IssuerCertificateIdentifierResourceIdentifier = {
  issuerCertificateSubject?: string;
  issuerId?: string;
  issuerCertificateSerialNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const issuerCertificateIdentifierResourceIdentifierProperties: s.Shape<IssuerCertificateIdentifierResourceIdentifier> =
  {
    issuerCertificateSubject: s.optional(s.string()),
    issuerId: s.optional(s.string()),
    issuerCertificateSerialNumber: s.optional(s.string()),
  };

export const issuerCertificateIdentifierResourceIdentifierInternalSchema: Schema<IssuerCertificateIdentifierResourceIdentifier> =
  s.object<IssuerCertificateIdentifierResourceIdentifier>(
    issuerCertificateIdentifierResourceIdentifierProperties,
    { additionalProperties: s.json() },
  );

export const issuerCertificateIdentifierResourceIdentifierSchema: Schema<IssuerCertificateIdentifierResourceIdentifier> =
  s.lazySchema(() =>
    s.object<IssuerCertificateIdentifierResourceIdentifier>(
      {
        ...issuerCertificateIdentifierResourceIdentifierProperties,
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
