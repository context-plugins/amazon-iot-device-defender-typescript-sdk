import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAuthorizerResponse = {
  authorizerName?: string;
  authorizerArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createAuthorizerResponseProperties: s.Shape<CreateAuthorizerResponse> = {
  authorizerName: s.optional(s.string()),
  authorizerArn: s.optional(s.string()),
};

export const createAuthorizerResponseInternalSchema: Schema<CreateAuthorizerResponse> =
  s.object<CreateAuthorizerResponse>(createAuthorizerResponseProperties, { additionalProperties: s.json() });

export const createAuthorizerResponseSchema: Schema<CreateAuthorizerResponse> = s.lazySchema(() =>
  s.object<CreateAuthorizerResponse>(
    {
      ...createAuthorizerResponseProperties,
      authorizerName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+"))),
      authorizerArn: s.optional(s.string().check(s.maxLength(2048))),
    },
    { additionalProperties: s.json() },
  ),
);
