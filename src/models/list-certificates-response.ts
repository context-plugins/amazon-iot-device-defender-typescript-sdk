import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateInternalSchema, certificateSchema, type Certificate } from "./certificate.js";

/** The output of the ListCertificates operation. */
export type ListCertificatesResponse = {
  certificates?: Certificate[];
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCertificatesResponseProperties: s.Shape<ListCertificatesResponse> = {
  certificates: s.optional(s.array(s.lazy(() => certificateInternalSchema))),
  nextMarker: s.optional(s.string()),
};

export const listCertificatesResponseInternalSchema: Schema<ListCertificatesResponse> =
  s.object<ListCertificatesResponse>(listCertificatesResponseProperties, { additionalProperties: s.json() });

export const listCertificatesResponseSchema: Schema<ListCertificatesResponse> = s.lazySchema(() =>
  s.object<ListCertificatesResponse>(
    {
      ...listCertificatesResponseProperties,
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      nextMarker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
    },
    { additionalProperties: s.json() },
  ),
);
