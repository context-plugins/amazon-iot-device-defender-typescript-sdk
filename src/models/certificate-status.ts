import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CertificateStatus = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Revoked: "REVOKED",
  PendingTransfer: "PENDING_TRANSFER",
  RegisterInactive: "REGISTER_INACTIVE",
  PendingActivation: "PENDING_ACTIVATION",
} as const;
export type CertificateStatus = (typeof CertificateStatus)[keyof typeof CertificateStatus] | (string & {});

export const certificateStatusSchema: EnumSchema<CertificateStatus> =
  s.enumOf<CertificateStatus>(CertificateStatus);
