import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type TokenSigningPublicKeys = {
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, string>;
};

const tokenSigningPublicKeysProperties: s.Shape<TokenSigningPublicKeys> = {};

export const tokenSigningPublicKeysInternalSchema: Schema<TokenSigningPublicKeys> =
  s.object<TokenSigningPublicKeys>(tokenSigningPublicKeysProperties, { additionalProperties: s.string() });

export const tokenSigningPublicKeysSchema: Schema<TokenSigningPublicKeys> = s.lazySchema(() =>
  s.object<TokenSigningPublicKeys>(tokenSigningPublicKeysProperties, {
    additionalProperties: s.string().check(s.maxLength(5120), s.pattern("[\\s\\S]*")),
  }),
);
