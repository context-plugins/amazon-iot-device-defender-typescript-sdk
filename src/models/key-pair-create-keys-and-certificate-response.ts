import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyPairCreateKeysAndCertificateResponse = {
  publicKey?: string;
  privateKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const keyPairCreateKeysAndCertificateResponseProperties: s.Shape<KeyPairCreateKeysAndCertificateResponse> = {
  publicKey: s.optional(s.string()),
  privateKey: s.optional(s.string()),
  _keysMap: {
    publicKey: "PublicKey",
    privateKey: "PrivateKey",
  },
};

export const keyPairCreateKeysAndCertificateResponseInternalSchema: Schema<KeyPairCreateKeysAndCertificateResponse> =
  s.object<KeyPairCreateKeysAndCertificateResponse>(keyPairCreateKeysAndCertificateResponseProperties, {
    additionalProperties: s.json(),
  });

export const keyPairCreateKeysAndCertificateResponseSchema: Schema<KeyPairCreateKeysAndCertificateResponse> =
  s.lazySchema(() =>
    s.object<KeyPairCreateKeysAndCertificateResponse>(
      {
        ...keyPairCreateKeysAndCertificateResponseProperties,
        publicKey: s.optional(s.string().check(s.minLength(1))),
        privateKey: s.optional(s.string().check(s.minLength(1))),
      },
      { additionalProperties: s.json() },
    ),
  );
