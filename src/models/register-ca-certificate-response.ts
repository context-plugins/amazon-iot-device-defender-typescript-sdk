import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output from the RegisterCACertificateResponse operation. */
export type RegisterCaCertificateResponse = {
  certificateArn?: string;
  certificateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const registerCaCertificateResponseProperties: s.Shape<RegisterCaCertificateResponse> = {
  certificateArn: s.optional(s.string()),
  certificateId: s.optional(s.string()),
};

export const registerCaCertificateResponseInternalSchema: Schema<RegisterCaCertificateResponse> =
  s.object<RegisterCaCertificateResponse>(registerCaCertificateResponseProperties, {
    additionalProperties: s.json(),
  });

export const registerCaCertificateResponseSchema: Schema<RegisterCaCertificateResponse> = s.lazySchema(() =>
  s.object<RegisterCaCertificateResponse>(
    {
      ...registerCaCertificateResponseProperties,
      certificateId: s.optional(
        s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
