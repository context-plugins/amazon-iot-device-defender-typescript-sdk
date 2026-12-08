import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The verification state of the violation (detect alarm). */
export const VerificationStateActiveViolation = {
  FalsePositive: "FALSE_POSITIVE",
  BenignPositive: "BENIGN_POSITIVE",
  TruePositive: "TRUE_POSITIVE",
  Unknown: "UNKNOWN",
} as const;
export type VerificationStateActiveViolation =
  | (typeof VerificationStateActiveViolation)[keyof typeof VerificationStateActiveViolation]
  | (string & {});

export const verificationStateActiveViolationSchema: EnumSchema<VerificationStateActiveViolation> =
  s.enumOf<VerificationStateActiveViolation>(VerificationStateActiveViolation);
