import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCertificateRegisterNoCaRequestSchema,
  type StatusCertificateRegisterNoCaRequest,
} from "./status-certificate-register-no-ca-request.js";

export type CertificateRegisterNoCaRequest = {
  /** The PEM of a certificate. */
  certificatePem: string;
  /** The status of the register certificate request. */
  status?: StatusCertificateRegisterNoCaRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const certificateRegisterNoCaRequestProperties: s.Shape<CertificateRegisterNoCaRequest> = {
  certificatePem: s.string(),
  status: s.optional(s.lazy(() => statusCertificateRegisterNoCaRequestSchema)),
};

export const certificateRegisterNoCaRequestInternalSchema: Schema<CertificateRegisterNoCaRequest> =
  s.object<CertificateRegisterNoCaRequest>(certificateRegisterNoCaRequestProperties, {
    additionalProperties: s.json(),
  });

export const certificateRegisterNoCaRequestSchema: Schema<CertificateRegisterNoCaRequest> = s.lazySchema(() =>
  s.object<CertificateRegisterNoCaRequest>(
    {
      ...certificateRegisterNoCaRequestProperties,
      certificatePem: s.string().check(s.minLength(1), s.maxLength(65536), s.pattern("[\\s\\S]*")),
    },
    { additionalProperties: s.json() },
  ),
);
