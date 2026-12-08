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

export type AuthorizerDescriptionDescribeAuthorizerResponse = {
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

const authorizerDescriptionDescribeAuthorizerResponseProperties: s.Shape<AuthorizerDescriptionDescribeAuthorizerResponse> =
  {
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

export const authorizerDescriptionDescribeAuthorizerResponseInternalSchema: Schema<AuthorizerDescriptionDescribeAuthorizerResponse> =
  s.object<AuthorizerDescriptionDescribeAuthorizerResponse>(
    authorizerDescriptionDescribeAuthorizerResponseProperties,
    { additionalProperties: s.json() },
  );

export const authorizerDescriptionDescribeAuthorizerResponseSchema: Schema<AuthorizerDescriptionDescribeAuthorizerResponse> =
  s.lazySchema(() =>
    s.object<AuthorizerDescriptionDescribeAuthorizerResponse>(
      {
        ...authorizerDescriptionDescribeAuthorizerResponseProperties,
        authorizerName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+")),
        ),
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
