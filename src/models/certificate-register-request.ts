import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTCertificateApiSchema,
  type StatusAwsIoTCertificateApi,
} from "./status-aws-io-tcertificate-api.js";

export type CertificateRegisterRequest = {
  /** The PEM of a certificate. */
  certificatePem: string;
  /** The PEM of a certificate. */
  caCertificatePem?: string;
  /**
   * The status of the register certificate request. Valid values that you can use include
   * <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.
   */
  status?: StatusAwsIoTCertificateApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const certificateRegisterRequestProperties: s.Shape<CertificateRegisterRequest> = {
  certificatePem: s.string(),
  caCertificatePem: s.optional(s.string()),
  status: s.optional(s.lazy(() => statusAwsIoTCertificateApiSchema)),
};

export const certificateRegisterRequestInternalSchema: Schema<CertificateRegisterRequest> =
  s.object<CertificateRegisterRequest>(certificateRegisterRequestProperties, {
    additionalProperties: s.json(),
  });

export const certificateRegisterRequestSchema: Schema<CertificateRegisterRequest> = s.lazySchema(() =>
  s.object<CertificateRegisterRequest>(
    {
      ...certificateRegisterRequestProperties,
      certificatePem: s.string().check(s.minLength(1), s.maxLength(65536), s.pattern("[\\s\\S]*")),
      caCertificatePem: s.optional(
        s.string().check(s.minLength(1), s.maxLength(65536), s.pattern("[\\s\\S]*")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
