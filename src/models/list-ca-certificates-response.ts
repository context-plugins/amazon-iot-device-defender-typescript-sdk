import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caCertificateInternalSchema, caCertificateSchema, type CaCertificate } from "./ca-certificate.js";

/** The output from the ListCACertificates operation. */
export type ListCaCertificatesResponse = {
  certificates?: CaCertificate[];
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCaCertificatesResponseProperties: s.Shape<ListCaCertificatesResponse> = {
  certificates: s.optional(s.array(s.lazy(() => caCertificateInternalSchema))),
  nextMarker: s.optional(s.string()),
};

export const listCaCertificatesResponseInternalSchema: Schema<ListCaCertificatesResponse> =
  s.object<ListCaCertificatesResponse>(listCaCertificatesResponseProperties, {
    additionalProperties: s.json(),
  });

export const listCaCertificatesResponseSchema: Schema<ListCaCertificatesResponse> = s.lazySchema(() =>
  s.object<ListCaCertificatesResponse>(
    {
      ...listCaCertificatesResponseProperties,
      certificates: s.optional(s.array(s.lazy(() => caCertificateSchema))),
      nextMarker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
    },
    { additionalProperties: s.json() },
  ),
);
