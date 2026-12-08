import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DefaultAuthorizerRequest = {
  /** The authorizer name. */
  authorizerName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const defaultAuthorizerRequestProperties: s.Shape<DefaultAuthorizerRequest> = {
  authorizerName: s.string(),
};

export const defaultAuthorizerRequestInternalSchema: Schema<DefaultAuthorizerRequest> =
  s.object<DefaultAuthorizerRequest>(defaultAuthorizerRequestProperties, { additionalProperties: s.json() });

export const defaultAuthorizerRequestSchema: Schema<DefaultAuthorizerRequest> = s.lazySchema(() =>
  s.object<DefaultAuthorizerRequest>(
    {
      ...defaultAuthorizerRequestProperties,
      authorizerName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+")),
    },
    { additionalProperties: s.json() },
  ),
);
