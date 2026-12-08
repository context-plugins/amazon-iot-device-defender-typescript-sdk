import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authResultInternalSchema, authResultSchema, type AuthResult } from "./auth-result.js";

export type TestAuthorizationResponse = {
  authResults?: AuthResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const testAuthorizationResponseProperties: s.Shape<TestAuthorizationResponse> = {
  authResults: s.optional(s.array(s.lazy(() => authResultInternalSchema))),
};

export const testAuthorizationResponseInternalSchema: Schema<TestAuthorizationResponse> =
  s.object<TestAuthorizationResponse>(testAuthorizationResponseProperties, {
    additionalProperties: s.json(),
  });

export const testAuthorizationResponseSchema: Schema<TestAuthorizationResponse> = s.lazySchema(() =>
  s.object<TestAuthorizationResponse>(
    {
      ...testAuthorizationResponseProperties,
      authResults: s.optional(s.array(s.lazy(() => authResultSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
