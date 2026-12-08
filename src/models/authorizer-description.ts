import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authorizerStatusAuthorizerDescriptionSchema,
  type AuthorizerStatusAuthorizerDescription,
} from "./authorizer-status-authorizer-description.js";
import {
  tokenSigningPublicKeysInternalSchema,
  tokenSigningPublicKeysSchema,
  type TokenSigningPublicKeys,
} from "./token-signing-public-keys.js";

/** The authorizer description. */
export type AuthorizerDescription = {
  authorizerName?: string;
  authorizerArn?: string;
  authorizerFunctionArn?: string;
  tokenKeyName?: string;
  tokenSigningPublicKeys?: TokenSigningPublicKeys;
  status?: AuthorizerStatusAuthorizerDescription;
  creationDate?: Date;
  lastModifiedDate?: Date;
  signingDisabled?: boolean;
  enableCachingForHttp?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const authorizerDescriptionProperties: s.Shape<AuthorizerDescription> = {
  authorizerName: s.optional(s.string()),
  authorizerArn: s.optional(s.string()),
  authorizerFunctionArn: s.optional(s.string()),
  tokenKeyName: s.optional(s.string()),
  tokenSigningPublicKeys: s.optional(s.lazy(() => tokenSigningPublicKeysInternalSchema)),
  status: s.optional(s.lazy(() => authorizerStatusAuthorizerDescriptionSchema)),
  creationDate: s.optional(s.dateTime()),
  lastModifiedDate: s.optional(s.dateTime()),
  signingDisabled: s.optional(s.boolean()),
  enableCachingForHttp: s.optional(s.boolean()),
};

export const authorizerDescriptionInternalSchema: Schema<AuthorizerDescription> =
  s.object<AuthorizerDescription>(authorizerDescriptionProperties, { additionalProperties: s.json() });

export const authorizerDescriptionSchema: Schema<AuthorizerDescription> = s.lazySchema(() =>
  s.object<AuthorizerDescription>(
    {
      ...authorizerDescriptionProperties,
      authorizerName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+"))),
      authorizerArn: s.optional(s.string().check(s.maxLength(2048))),
      authorizerFunctionArn: s.optional(s.string().check(s.maxLength(2048), s.pattern("[\\s\\S]*"))),
      tokenKeyName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      ),
      tokenSigningPublicKeys: s.optional(s.lazy(() => tokenSigningPublicKeysSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
