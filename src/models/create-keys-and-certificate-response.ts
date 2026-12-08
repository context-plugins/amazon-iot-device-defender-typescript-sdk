import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  keyPairCreateKeysAndCertificateResponseInternalSchema,
  keyPairCreateKeysAndCertificateResponseSchema,
  type KeyPairCreateKeysAndCertificateResponse,
} from "./key-pair-create-keys-and-certificate-response.js";

/** The output of the CreateKeysAndCertificate operation. */
export type CreateKeysAndCertificateResponse = {
  certificateArn?: string;
  certificateId?: string;
  certificatePem?: string;
  keyPair?: KeyPairCreateKeysAndCertificateResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createKeysAndCertificateResponseProperties: s.Shape<CreateKeysAndCertificateResponse> = {
  certificateArn: s.optional(s.string()),
  certificateId: s.optional(s.string()),
  certificatePem: s.optional(s.string()),
  keyPair: s.optional(s.lazy(() => keyPairCreateKeysAndCertificateResponseInternalSchema)),
};

export const createKeysAndCertificateResponseInternalSchema: Schema<CreateKeysAndCertificateResponse> =
  s.object<CreateKeysAndCertificateResponse>(createKeysAndCertificateResponseProperties, {
    additionalProperties: s.json(),
  });

export const createKeysAndCertificateResponseSchema: Schema<CreateKeysAndCertificateResponse> = s.lazySchema(
  () =>
    s.object<CreateKeysAndCertificateResponse>(
      {
        ...createKeysAndCertificateResponseProperties,
        certificateId: s.optional(
          s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
        ),
        certificatePem: s.optional(
          s.string().check(s.minLength(1), s.maxLength(65536), s.pattern("[\\s\\S]*")),
        ),
        keyPair: s.optional(s.lazy(() => keyPairCreateKeysAndCertificateResponseSchema)),
      },
      { additionalProperties: s.json() },
    ),
);
