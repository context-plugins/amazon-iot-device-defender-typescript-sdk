import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  certificateDescriptionDescribeCertificateResponseInternalSchema,
  certificateDescriptionDescribeCertificateResponseSchema,
  type CertificateDescriptionDescribeCertificateResponse,
} from "./certificate-description-describe-certificate-response.js";

/** The output of the DescribeCertificate operation. */
export type DescribeCertificateResponse = {
  certificateDescription?: CertificateDescriptionDescribeCertificateResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeCertificateResponseProperties: s.Shape<DescribeCertificateResponse> = {
  certificateDescription: s.optional(
    s.lazy(() => certificateDescriptionDescribeCertificateResponseInternalSchema),
  ),
};

export const describeCertificateResponseInternalSchema: Schema<DescribeCertificateResponse> =
  s.object<DescribeCertificateResponse>(describeCertificateResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeCertificateResponseSchema: Schema<DescribeCertificateResponse> = s.lazySchema(() =>
  s.object<DescribeCertificateResponse>(
    {
      ...describeCertificateResponseProperties,
      certificateDescription: s.optional(
        s.lazy(() => certificateDescriptionDescribeCertificateResponseSchema),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
