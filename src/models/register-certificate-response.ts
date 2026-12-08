import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output from the RegisterCertificate operation. */
export type RegisterCertificateResponse = {
  certificateArn?: string;
  certificateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const registerCertificateResponseProperties: s.Shape<RegisterCertificateResponse> = {
  certificateArn: s.optional(s.string()),
  certificateId: s.optional(s.string()),
};

export const registerCertificateResponseInternalSchema: Schema<RegisterCertificateResponse> =
  s.object<RegisterCertificateResponse>(registerCertificateResponseProperties, {
    additionalProperties: s.json(),
  });

export const registerCertificateResponseSchema: Schema<RegisterCertificateResponse> = s.lazySchema(() =>
  s.object<RegisterCertificateResponse>(
    {
      ...registerCertificateResponseProperties,
      certificateId: s.optional(
        s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
