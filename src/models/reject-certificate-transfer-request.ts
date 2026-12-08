import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RejectCertificateTransferRequest = {
  /** The reason the certificate transfer was rejected. */
  rejectReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const rejectCertificateTransferRequestProperties: s.Shape<RejectCertificateTransferRequest> = {
  rejectReason: s.optional(s.string()),
};

export const rejectCertificateTransferRequestInternalSchema: Schema<RejectCertificateTransferRequest> =
  s.object<RejectCertificateTransferRequest>(rejectCertificateTransferRequestProperties, {
    additionalProperties: s.json(),
  });

export const rejectCertificateTransferRequestSchema: Schema<RejectCertificateTransferRequest> = s.lazySchema(
  () =>
    s.object<RejectCertificateTransferRequest>(
      {
        ...rejectCertificateTransferRequestProperties,
        rejectReason: s.optional(s.string().check(s.maxLength(128), s.pattern("[\\s\\S]*"))),
      },
      { additionalProperties: s.json() },
    ),
);
