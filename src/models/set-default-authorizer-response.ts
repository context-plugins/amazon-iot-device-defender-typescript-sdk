import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetDefaultAuthorizerResponse = {
  authorizerName?: string;
  authorizerArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const setDefaultAuthorizerResponseProperties: s.Shape<SetDefaultAuthorizerResponse> = {
  authorizerName: s.optional(s.string()),
  authorizerArn: s.optional(s.string()),
};

export const setDefaultAuthorizerResponseInternalSchema: Schema<SetDefaultAuthorizerResponse> =
  s.object<SetDefaultAuthorizerResponse>(setDefaultAuthorizerResponseProperties, {
    additionalProperties: s.json(),
  });

export const setDefaultAuthorizerResponseSchema: Schema<SetDefaultAuthorizerResponse> = s.lazySchema(() =>
  s.object<SetDefaultAuthorizerResponse>(
    {
      ...setDefaultAuthorizerResponseProperties,
      authorizerName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+"))),
      authorizerArn: s.optional(s.string().check(s.maxLength(2048))),
    },
    { additionalProperties: s.json() },
  ),
);
