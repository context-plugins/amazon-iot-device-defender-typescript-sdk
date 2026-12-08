import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  caCertificateStatusCaCertificateSchema,
  type CaCertificateStatusCaCertificate,
} from "./ca-certificate-status-ca-certificate.js";

/** A CA certificate. */
export type CaCertificate = {
  certificateArn?: string;
  certificateId?: string;
  status?: CaCertificateStatusCaCertificate;
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const caCertificateProperties: s.Shape<CaCertificate> = {
  certificateArn: s.optional(s.string()),
  certificateId: s.optional(s.string()),
  status: s.optional(s.lazy(() => caCertificateStatusCaCertificateSchema)),
  creationDate: s.optional(s.dateTime()),
};

export const caCertificateInternalSchema: Schema<CaCertificate> = s.object<CaCertificate>(
  caCertificateProperties,
  { additionalProperties: s.json() },
);

export const caCertificateSchema: Schema<CaCertificate> = s.lazySchema(() =>
  s.object<CaCertificate>(
    {
      ...caCertificateProperties,
      certificateId: s.optional(
        s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
