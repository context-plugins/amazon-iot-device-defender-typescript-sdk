import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeAuthInfoSchema, type ActionTypeAuthInfo } from "./action-type-auth-info.js";

/** A collection of authorization information. */
export type AuthInfo = {
  actionType?: ActionTypeAuthInfo;
  resources: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const authInfoProperties: s.Shape<AuthInfo> = {
  actionType: s.optional(s.lazy(() => actionTypeAuthInfoSchema)),
  resources: s.array(s.string()),
};

export const authInfoInternalSchema: Schema<AuthInfo> = s.object<AuthInfo>(authInfoProperties, {
  additionalProperties: s.json(),
});

export const authInfoSchema: Schema<AuthInfo> = s.lazySchema(() =>
  s.object<AuthInfo>(
    {
      ...authInfoProperties,
      resources: s.array(s.string().check(s.maxLength(2048), s.pattern("[\\s\\S]*"))),
    },
    { additionalProperties: s.json() },
  ),
);
