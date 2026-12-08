import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyPairCreateProvisioningClaimResponse = {
  publicKey?: string;
  privateKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const keyPairCreateProvisioningClaimResponseProperties: s.Shape<KeyPairCreateProvisioningClaimResponse> = {
  publicKey: s.optional(s.string()),
  privateKey: s.optional(s.string()),
  _keysMap: {
    publicKey: "PublicKey",
    privateKey: "PrivateKey",
  },
};

export const keyPairCreateProvisioningClaimResponseInternalSchema: Schema<KeyPairCreateProvisioningClaimResponse> =
  s.object<KeyPairCreateProvisioningClaimResponse>(keyPairCreateProvisioningClaimResponseProperties, {
    additionalProperties: s.json(),
  });

export const keyPairCreateProvisioningClaimResponseSchema: Schema<KeyPairCreateProvisioningClaimResponse> =
  s.lazySchema(() =>
    s.object<KeyPairCreateProvisioningClaimResponse>(
      {
        ...keyPairCreateProvisioningClaimResponseProperties,
        publicKey: s.optional(s.string().check(s.minLength(1))),
        privateKey: s.optional(s.string().check(s.minLength(1))),
      },
      { additionalProperties: s.json() },
    ),
  );
