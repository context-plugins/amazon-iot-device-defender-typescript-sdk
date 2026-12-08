import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  keyPairCreateProvisioningClaimResponseInternalSchema,
  keyPairCreateProvisioningClaimResponseSchema,
  type KeyPairCreateProvisioningClaimResponse,
} from "./key-pair-create-provisioning-claim-response.js";

export type CreateProvisioningClaimResponse = {
  certificateId?: string;
  certificatePem?: string;
  keyPair?: KeyPairCreateProvisioningClaimResponse;
  expiration?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createProvisioningClaimResponseProperties: s.Shape<CreateProvisioningClaimResponse> = {
  certificateId: s.optional(s.string()),
  certificatePem: s.optional(s.string()),
  keyPair: s.optional(s.lazy(() => keyPairCreateProvisioningClaimResponseInternalSchema)),
  expiration: s.optional(s.dateTime()),
};

export const createProvisioningClaimResponseInternalSchema: Schema<CreateProvisioningClaimResponse> =
  s.object<CreateProvisioningClaimResponse>(createProvisioningClaimResponseProperties, {
    additionalProperties: s.json(),
  });

export const createProvisioningClaimResponseSchema: Schema<CreateProvisioningClaimResponse> = s.lazySchema(
  () =>
    s.object<CreateProvisioningClaimResponse>(
      {
        ...createProvisioningClaimResponseProperties,
        certificateId: s.optional(
          s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
        ),
        certificatePem: s.optional(
          s.string().check(s.minLength(1), s.maxLength(65536), s.pattern("[\\s\\S]*")),
        ),
        keyPair: s.optional(s.lazy(() => keyPairCreateProvisioningClaimResponseSchema)),
      },
      { additionalProperties: s.json() },
    ),
);
