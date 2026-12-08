import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  certificateDescriptionInternalSchema,
  certificateDescriptionSchema,
  type CertificateDescription,
} from "./certificate-description.js";
import {
  registrationConfigDescribeCaCertificateResponseInternalSchema,
  registrationConfigDescribeCaCertificateResponseSchema,
  type RegistrationConfigDescribeCaCertificateResponse,
} from "./registration-config-describe-ca-certificate-response.js";

/** The output from the DescribeCACertificate operation. */
export type DescribeCaCertificateResponse = {
  certificateDescription?: CertificateDescription;
  registrationConfig?: RegistrationConfigDescribeCaCertificateResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeCaCertificateResponseProperties: s.Shape<DescribeCaCertificateResponse> = {
  certificateDescription: s.optional(s.lazy(() => certificateDescriptionInternalSchema)),
  registrationConfig: s.optional(s.lazy(() => registrationConfigDescribeCaCertificateResponseInternalSchema)),
};

export const describeCaCertificateResponseInternalSchema: Schema<DescribeCaCertificateResponse> =
  s.object<DescribeCaCertificateResponse>(describeCaCertificateResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeCaCertificateResponseSchema: Schema<DescribeCaCertificateResponse> = s.lazySchema(() =>
  s.object<DescribeCaCertificateResponse>(
    {
      ...describeCaCertificateResponseProperties,
      certificateDescription: s.optional(s.lazy(() => certificateDescriptionSchema)),
      registrationConfig: s.optional(s.lazy(() => registrationConfigDescribeCaCertificateResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
