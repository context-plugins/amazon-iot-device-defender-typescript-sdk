import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterCertificateWithoutCaResponse = {
  certificateArn?: string;
  certificateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const registerCertificateWithoutCaResponseProperties: s.Shape<RegisterCertificateWithoutCaResponse> = {
  certificateArn: s.optional(s.string()),
  certificateId: s.optional(s.string()),
};

export const registerCertificateWithoutCaResponseInternalSchema: Schema<RegisterCertificateWithoutCaResponse> =
  s.object<RegisterCertificateWithoutCaResponse>(registerCertificateWithoutCaResponseProperties, {
    additionalProperties: s.json(),
  });

export const registerCertificateWithoutCaResponseSchema: Schema<RegisterCertificateWithoutCaResponse> =
  s.lazySchema(() =>
    s.object<RegisterCertificateWithoutCaResponse>(
      {
        ...registerCertificateWithoutCaResponseProperties,
        certificateId: s.optional(
          s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
