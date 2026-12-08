import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  certificateModeCertificateSchema,
  type CertificateModeCertificate,
} from "./certificate-mode-certificate.js";
import {
  certificateStatusCertificateSchema,
  type CertificateStatusCertificate,
} from "./certificate-status-certificate.js";

/** Information about a certificate. */
export type Certificate = {
  certificateArn?: string;
  certificateId?: string;
  status?: CertificateStatusCertificate;
  certificateMode?: CertificateModeCertificate;
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const certificateProperties: s.Shape<Certificate> = {
  certificateArn: s.optional(s.string()),
  certificateId: s.optional(s.string()),
  status: s.optional(s.lazy(() => certificateStatusCertificateSchema)),
  certificateMode: s.optional(s.lazy(() => certificateModeCertificateSchema)),
  creationDate: s.optional(s.dateTime()),
};

export const certificateInternalSchema: Schema<Certificate> = s.object<Certificate>(certificateProperties, {
  additionalProperties: s.json(),
});

export const certificateSchema: Schema<Certificate> = s.lazySchema(() =>
  s.object<Certificate>(
    {
      ...certificateProperties,
      certificateId: s.optional(
        s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
