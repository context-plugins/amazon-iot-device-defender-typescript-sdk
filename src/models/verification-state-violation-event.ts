import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The verification state of the violation (detect alarm). */
export const VerificationStateViolationEvent = {
  FalsePositive: "FALSE_POSITIVE",
  BenignPositive: "BENIGN_POSITIVE",
  TruePositive: "TRUE_POSITIVE",
  Unknown: "UNKNOWN",
} as const;
export type VerificationStateViolationEvent =
  | (typeof VerificationStateViolationEvent)[keyof typeof VerificationStateViolationEvent]
  | (string & {});

export const verificationStateViolationEventSchema: EnumSchema<VerificationStateViolationEvent> =
  s.enumOf<VerificationStateViolationEvent>(VerificationStateViolationEvent);
