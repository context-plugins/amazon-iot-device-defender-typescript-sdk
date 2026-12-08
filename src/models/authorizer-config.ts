import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An object that specifies the authorization service for a domain. */
export type AuthorizerConfig = {
  defaultAuthorizerName?: string;
  allowAuthorizerOverride?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const authorizerConfigProperties: s.Shape<AuthorizerConfig> = {
  defaultAuthorizerName: s.optional(s.string()),
  allowAuthorizerOverride: s.optional(s.boolean()),
};

export const authorizerConfigInternalSchema: Schema<AuthorizerConfig> = s.object<AuthorizerConfig>(
  authorizerConfigProperties,
  { additionalProperties: s.json() },
);

export const authorizerConfigSchema: Schema<AuthorizerConfig> = s.lazySchema(() =>
  s.object<AuthorizerConfig>(
    {
      ...authorizerConfigProperties,
      defaultAuthorizerName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
