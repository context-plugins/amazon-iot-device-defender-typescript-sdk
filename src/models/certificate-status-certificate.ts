import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * <p>The status of the certificate.</p> <p>The status value REGISTER_INACTIVE is deprecated and
 * should not be used.</p>
 */
export const CertificateStatusCertificate = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Revoked: "REVOKED",
  PendingTransfer: "PENDING_TRANSFER",
  RegisterInactive: "REGISTER_INACTIVE",
  PendingActivation: "PENDING_ACTIVATION",
} as const;
export type CertificateStatusCertificate =
  | (typeof CertificateStatusCertificate)[keyof typeof CertificateStatusCertificate]
  | (string & {});

export const certificateStatusCertificateSchema: EnumSchema<CertificateStatusCertificate> =
  s.enumOf<CertificateStatusCertificate>(CertificateStatusCertificate);
