import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allowedAuthResultInternalSchema,
  allowedAuthResultSchema,
  type AllowedAuthResult,
} from "./allowed-auth-result.js";
import { authDecisionAuthResultSchema, type AuthDecisionAuthResult } from "./auth-decision-auth-result.js";
import {
  authInfoAuthResultInternalSchema,
  authInfoAuthResultSchema,
  type AuthInfoAuthResult,
} from "./auth-info-auth-result.js";
import {
  deniedAuthResultInternalSchema,
  deniedAuthResultSchema,
  type DeniedAuthResult,
} from "./denied-auth-result.js";

/** The authorizer result. */
export type AuthResult = {
  authInfo?: AuthInfoAuthResult;
  allowed?: AllowedAuthResult;
  denied?: DeniedAuthResult;
  authDecision?: AuthDecisionAuthResult;
  missingContextValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const authResultProperties: s.Shape<AuthResult> = {
  authInfo: s.optional(s.lazy(() => authInfoAuthResultInternalSchema)),
  allowed: s.optional(s.lazy(() => allowedAuthResultInternalSchema)),
  denied: s.optional(s.lazy(() => deniedAuthResultInternalSchema)),
  authDecision: s.optional(s.lazy(() => authDecisionAuthResultSchema)),
  missingContextValues: s.optional(s.array(s.string())),
};

export const authResultInternalSchema: Schema<AuthResult> = s.object<AuthResult>(authResultProperties, {
  additionalProperties: s.json(),
});

export const authResultSchema: Schema<AuthResult> = s.lazySchema(() =>
  s.object<AuthResult>(
    {
      ...authResultProperties,
      authInfo: s.optional(s.lazy(() => authInfoAuthResultSchema)),
      allowed: s.optional(s.lazy(() => allowedAuthResultSchema)),
      denied: s.optional(s.lazy(() => deniedAuthResultSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
