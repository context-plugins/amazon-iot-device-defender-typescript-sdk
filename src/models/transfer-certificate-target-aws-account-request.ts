import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransferCertificateTargetAwsAccountRequest = {
  /** The transfer message. */
  transferMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const transferCertificateTargetAwsAccountRequestProperties: s.Shape<TransferCertificateTargetAwsAccountRequest> =
  {
    transferMessage: s.optional(s.string()),
  };

export const transferCertificateTargetAwsAccountRequestInternalSchema: Schema<TransferCertificateTargetAwsAccountRequest> =
  s.object<TransferCertificateTargetAwsAccountRequest>(transferCertificateTargetAwsAccountRequestProperties, {
    additionalProperties: s.json(),
  });

export const transferCertificateTargetAwsAccountRequestSchema: Schema<TransferCertificateTargetAwsAccountRequest> =
  s.lazySchema(() =>
    s.object<TransferCertificateTargetAwsAccountRequest>(
      {
        ...transferCertificateTargetAwsAccountRequestProperties,
        transferMessage: s.optional(s.string().check(s.maxLength(128), s.pattern("[\\s\\S]*"))),
      },
      { additionalProperties: s.json() },
    ),
  );
