import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CaCertificateStatus = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type CaCertificateStatus =
  | (typeof CaCertificateStatus)[keyof typeof CaCertificateStatus]
  | (string & {});

export const caCertificateStatusSchema: EnumSchema<CaCertificateStatus> =
  s.enumOf<CaCertificateStatus>(CaCertificateStatus);
