import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoRegistrationStatusVariantIobaiaSchema,
  type AutoRegistrationStatusVariantIobaia,
} from "./auto-registration-status-variant-iobaia.js";
import {
  caCertificateStatusVariantFzwnvxSchema,
  type CaCertificateStatusVariantFzwnvx,
} from "./ca-certificate-status-variant-fzwnvx.js";
import {
  certificateModeVariantNwjuycSchema,
  type CertificateModeVariantNwjuyc,
} from "./certificate-mode-variant-nwjuyc.js";
import { validitySchema, type Validity } from "./validity.js";

export type CertificateDescription = {
  certificateArn?: string;
  certificateId?: string;
  status?: CaCertificateStatusVariantFzwnvx;
  certificatePem?: string;
  ownedBy?: string;
  creationDate?: Date;
  autoRegistrationStatus?: AutoRegistrationStatusVariantIobaia;
  lastModifiedDate?: Date;
  customerVersion?: number;
  generationId?: string;
  validity?: Validity;
  certificateMode?: CertificateModeVariantNwjuyc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const certificateDescriptionProperties: s.Shape<CertificateDescription> = {
  certificateArn: s.optional(s.string()),
  certificateId: s.optional(s.string()),
  status: s.optional(s.lazy(() => caCertificateStatusVariantFzwnvxSchema)),
  certificatePem: s.optional(s.string()),
  ownedBy: s.optional(s.string()),
  creationDate: s.optional(s.dateTime()),
  autoRegistrationStatus: s.optional(s.lazy(() => autoRegistrationStatusVariantIobaiaSchema)),
  lastModifiedDate: s.optional(s.dateTime()),
  customerVersion: s.optional(s.int()),
  generationId: s.optional(s.string()),
  validity: s.optional(s.lazy(() => validitySchema)),
  certificateMode: s.optional(s.lazy(() => certificateModeVariantNwjuycSchema)),
};

export const certificateDescriptionInternalSchema: Schema<CertificateDescription> =
  s.object<CertificateDescription>(certificateDescriptionProperties, { additionalProperties: s.json() });

export const certificateDescriptionSchema: Schema<CertificateDescription> = s.lazySchema(() =>
  s.object<CertificateDescription>(
    {
      ...certificateDescriptionProperties,
      certificateId: s.optional(
        s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      ),
      certificatePem: s.optional(
        s.string().check(s.minLength(1), s.maxLength(65536), s.pattern("[\\s\\S]*")),
      ),
      ownedBy: s.optional(s.string().check(s.minLength(12), s.maxLength(12), s.pattern("[0-9]+"))),
      customerVersion: s.optional(s.int().check(s.gte(1))),
    },
    { additionalProperties: s.json() },
  ),
);
