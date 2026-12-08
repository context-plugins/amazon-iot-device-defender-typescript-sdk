import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The final authorization decision of this scenario. Multiple statements are taken into account
 * when determining the authorization decision. An explicit deny statement can override multiple
 * allow statements.
 */
export const AuthDecisionAuthResult = {
  Allowed: "ALLOWED",
  ExplicitDeny: "EXPLICIT_DENY",
  ImplicitDeny: "IMPLICIT_DENY",
} as const;
export type AuthDecisionAuthResult =
  | (typeof AuthDecisionAuthResult)[keyof typeof AuthDecisionAuthResult]
  | (string & {});

export const authDecisionAuthResultSchema: EnumSchema<AuthDecisionAuthResult> =
  s.enumOf<AuthDecisionAuthResult>(AuthDecisionAuthResult);
