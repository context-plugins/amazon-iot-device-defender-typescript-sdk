import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * <p>The status of the CA certificate.</p> <p>The status value REGISTER_INACTIVE is deprecated and
 * should not be used.</p>
 */
export const CaCertificateStatusCaCertificate = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type CaCertificateStatusCaCertificate =
  | (typeof CaCertificateStatusCaCertificate)[keyof typeof CaCertificateStatusCaCertificate]
  | (string & {});

export const caCertificateStatusCaCertificateSchema: EnumSchema<CaCertificateStatusCaCertificate> =
  s.enumOf<CaCertificateStatusCaCertificate>(CaCertificateStatusCaCertificate);
