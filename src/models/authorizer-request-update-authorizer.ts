import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusAuthorizerRequestSchema, type StatusAuthorizerRequest } from "./status-authorizer-request.js";

export type AuthorizerRequestUpdateAuthorizer = {
  /** The ARN of the authorizer's Lambda function. */
  authorizerFunctionArn?: string;
  /** The key used to extract the token from the HTTP headers. */
  tokenKeyName?: string;
  /** The public keys used to verify the token signature. */
  tokenSigningPublicKeys?: Record<string, string>;
  /** The status of the update authorizer request. */
  status?: StatusAuthorizerRequest;
  /**
   * When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time
   * specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device
   * reuses the same HTTP connection.
   */
  enableCachingForHttp?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const authorizerRequestUpdateAuthorizerProperties: s.Shape<AuthorizerRequestUpdateAuthorizer> = {
  authorizerFunctionArn: s.optional(s.string()),
  tokenKeyName: s.optional(s.string()),
  tokenSigningPublicKeys: s.optional(s.record(s.string(), s.string())),
  status: s.optional(s.lazy(() => statusAuthorizerRequestSchema)),
  enableCachingForHttp: s.optional(s.boolean()),
};

export const authorizerRequestUpdateAuthorizerInternalSchema: Schema<AuthorizerRequestUpdateAuthorizer> =
  s.object<AuthorizerRequestUpdateAuthorizer>(authorizerRequestUpdateAuthorizerProperties, {
    additionalProperties: s.json(),
  });

export const authorizerRequestUpdateAuthorizerSchema: Schema<AuthorizerRequestUpdateAuthorizer> =
  s.lazySchema(() =>
    s.object<AuthorizerRequestUpdateAuthorizer>(
      {
        ...authorizerRequestUpdateAuthorizerProperties,
        authorizerFunctionArn: s.optional(s.string().check(s.maxLength(2048), s.pattern("[\\s\\S]*"))),
        tokenKeyName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        ),
        tokenSigningPublicKeys: s.optional(
          s.record(s.string(), s.string().check(s.maxLength(5120), s.pattern("[\\s\\S]*"))),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
