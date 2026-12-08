import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAuthorizerResponse = {
  authorizerName?: string;
  authorizerArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateAuthorizerResponseProperties: s.Shape<UpdateAuthorizerResponse> = {
  authorizerName: s.optional(s.string()),
  authorizerArn: s.optional(s.string()),
};

export const updateAuthorizerResponseInternalSchema: Schema<UpdateAuthorizerResponse> =
  s.object<UpdateAuthorizerResponse>(updateAuthorizerResponseProperties, { additionalProperties: s.json() });

export const updateAuthorizerResponseSchema: Schema<UpdateAuthorizerResponse> = s.lazySchema(() =>
  s.object<UpdateAuthorizerResponse>(
    {
      ...updateAuthorizerResponseProperties,
      authorizerName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+"))),
      authorizerArn: s.optional(s.string().check(s.maxLength(2048))),
    },
    { additionalProperties: s.json() },
  ),
);
