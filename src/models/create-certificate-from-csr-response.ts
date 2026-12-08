import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output from the CreateCertificateFromCsr operation. */
export type CreateCertificateFromCsrResponse = {
  certificateArn?: string;
  certificateId?: string;
  certificatePem?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createCertificateFromCsrResponseProperties: s.Shape<CreateCertificateFromCsrResponse> = {
  certificateArn: s.optional(s.string()),
  certificateId: s.optional(s.string()),
  certificatePem: s.optional(s.string()),
};

export const createCertificateFromCsrResponseInternalSchema: Schema<CreateCertificateFromCsrResponse> =
  s.object<CreateCertificateFromCsrResponse>(createCertificateFromCsrResponseProperties, {
    additionalProperties: s.json(),
  });

export const createCertificateFromCsrResponseSchema: Schema<CreateCertificateFromCsrResponse> = s.lazySchema(
  () =>
    s.object<CreateCertificateFromCsrResponse>(
      {
        ...createCertificateFromCsrResponseProperties,
        certificateId: s.optional(
          s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
        ),
        certificatePem: s.optional(
          s.string().check(s.minLength(1), s.maxLength(65536), s.pattern("[\\s\\S]*")),
        ),
      },
      { additionalProperties: s.json() },
    ),
);
