import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  certificateModeCertificateDescriptionSchema,
  type CertificateModeCertificateDescription,
} from "./certificate-mode-certificate-description.js";
import {
  certificateStatusCertificateDescriptionSchema,
  type CertificateStatusCertificateDescription,
} from "./certificate-status-certificate-description.js";
import {
  transferDataCertificateDescriptionInternalSchema,
  transferDataCertificateDescriptionSchema,
  type TransferDataCertificateDescription,
} from "./transfer-data-certificate-description.js";
import { validitySchema, type Validity } from "./validity.js";

export type CertificateDescriptionDescribeCertificateResponse = {
  certificateArn?: string;
  certificateId?: string;
  caCertificateId?: string;
  status?: CertificateStatusCertificateDescription;
  certificatePem?: string;
  ownedBy?: string;
  previousOwnedBy?: string;
  creationDate?: Date;
  lastModifiedDate?: Date;
  customerVersion?: number;
  transferData?: TransferDataCertificateDescription;
  generationId?: string;
  validity?: Validity;
  certificateMode?: CertificateModeCertificateDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const certificateDescriptionDescribeCertificateResponseProperties: s.Shape<CertificateDescriptionDescribeCertificateResponse> =
  {
    certificateArn: s.optional(s.string()),
    certificateId: s.optional(s.string()),
    caCertificateId: s.optional(s.string()),
    status: s.optional(s.lazy(() => certificateStatusCertificateDescriptionSchema)),
    certificatePem: s.optional(s.string()),
    ownedBy: s.optional(s.string()),
    previousOwnedBy: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
    customerVersion: s.optional(s.int()),
    transferData: s.optional(s.lazy(() => transferDataCertificateDescriptionInternalSchema)),
    generationId: s.optional(s.string()),
    validity: s.optional(s.lazy(() => validitySchema)),
    certificateMode: s.optional(s.lazy(() => certificateModeCertificateDescriptionSchema)),
  };

export const certificateDescriptionDescribeCertificateResponseInternalSchema: Schema<CertificateDescriptionDescribeCertificateResponse> =
  s.object<CertificateDescriptionDescribeCertificateResponse>(
    certificateDescriptionDescribeCertificateResponseProperties,
    { additionalProperties: s.json() },
  );

export const certificateDescriptionDescribeCertificateResponseSchema: Schema<CertificateDescriptionDescribeCertificateResponse> =
  s.lazySchema(() =>
    s.object<CertificateDescriptionDescribeCertificateResponse>(
      {
        ...certificateDescriptionDescribeCertificateResponseProperties,
        certificateId: s.optional(
          s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
        ),
        caCertificateId: s.optional(
          s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
        ),
        certificatePem: s.optional(
          s.string().check(s.minLength(1), s.maxLength(65536), s.pattern("[\\s\\S]*")),
        ),
        ownedBy: s.optional(s.string().check(s.minLength(12), s.maxLength(12), s.pattern("[0-9]+"))),
        previousOwnedBy: s.optional(s.string().check(s.minLength(12), s.maxLength(12), s.pattern("[0-9]+"))),
        customerVersion: s.optional(s.int().check(s.gte(1))),
        transferData: s.optional(s.lazy(() => transferDataCertificateDescriptionSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
