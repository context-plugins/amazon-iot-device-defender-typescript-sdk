import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the certificate. */
export const CertificateStatusCertificateDescription = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Revoked: "REVOKED",
  PendingTransfer: "PENDING_TRANSFER",
  RegisterInactive: "REGISTER_INACTIVE",
  PendingActivation: "PENDING_ACTIVATION",
} as const;
export type CertificateStatusCertificateDescription =
  | (typeof CertificateStatusCertificateDescription)[keyof typeof CertificateStatusCertificateDescription]
  | (string & {});

export const certificateStatusCertificateDescriptionSchema: EnumSchema<CertificateStatusCertificateDescription> =
  s.enumOf<CertificateStatusCertificateDescription>(CertificateStatusCertificateDescription);
