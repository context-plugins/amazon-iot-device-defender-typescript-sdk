import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes a key pair. */
export type KeyPair = {
  publicKey?: string;
  privateKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const keyPairProperties: s.Shape<KeyPair> = {
  publicKey: s.optional(s.string()),
  privateKey: s.optional(s.string()),
  _keysMap: {
    publicKey: "PublicKey",
    privateKey: "PrivateKey",
  },
};

export const keyPairInternalSchema: Schema<KeyPair> = s.object<KeyPair>(keyPairProperties, {
  additionalProperties: s.json(),
});

export const keyPairSchema: Schema<KeyPair> = s.lazySchema(() =>
  s.object<KeyPair>(
    {
      ...keyPairProperties,
      publicKey: s.optional(s.string().check(s.minLength(1))),
      privateKey: s.optional(s.string().check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);
