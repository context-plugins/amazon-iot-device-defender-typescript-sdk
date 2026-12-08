import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a CA certificate. */
export const CaCertificateStatusVariantFzwnvx = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type CaCertificateStatusVariantFzwnvx =
  | (typeof CaCertificateStatusVariantFzwnvx)[keyof typeof CaCertificateStatusVariantFzwnvx]
  | (string & {});

export const caCertificateStatusVariantFzwnvxSchema: EnumSchema<CaCertificateStatusVariantFzwnvx> =
  s.enumOf<CaCertificateStatusVariantFzwnvx>(CaCertificateStatusVariantFzwnvx);
