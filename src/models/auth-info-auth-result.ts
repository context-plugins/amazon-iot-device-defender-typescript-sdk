import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeAuthInfoSchema, type ActionTypeAuthInfo } from "./action-type-auth-info.js";

export type AuthInfoAuthResult = {
  actionType?: ActionTypeAuthInfo;
  resources: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const authInfoAuthResultProperties: s.Shape<AuthInfoAuthResult> = {
  actionType: s.optional(s.lazy(() => actionTypeAuthInfoSchema)),
  resources: s.array(s.string()),
};

export const authInfoAuthResultInternalSchema: Schema<AuthInfoAuthResult> = s.object<AuthInfoAuthResult>(
  authInfoAuthResultProperties,
  { additionalProperties: s.json() },
);

export const authInfoAuthResultSchema: Schema<AuthInfoAuthResult> = s.lazySchema(() =>
  s.object<AuthInfoAuthResult>(
    {
      ...authInfoAuthResultProperties,
      resources: s.array(s.string().check(s.maxLength(2048), s.pattern("[\\s\\S]*"))),
    },
    { additionalProperties: s.json() },
  ),
);
