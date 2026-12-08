import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CertificateMode = {
  Default: "DEFAULT",
  SniOnly: "SNI_ONLY",
} as const;
export type CertificateMode = (typeof CertificateMode)[keyof typeof CertificateMode] | (string & {});

export const certificateModeSchema: EnumSchema<CertificateMode> = s.enumOf<CertificateMode>(CertificateMode);
