import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AuthDecision = {
  Allowed: "ALLOWED",
  ExplicitDeny: "EXPLICIT_DENY",
  ImplicitDeny: "IMPLICIT_DENY",
} as const;
export type AuthDecision = (typeof AuthDecision)[keyof typeof AuthDecision] | (string & {});

export const authDecisionSchema: EnumSchema<AuthDecision> = s.enumOf<AuthDecision>(AuthDecision);
