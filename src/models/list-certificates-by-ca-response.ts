import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateInternalSchema, certificateSchema, type Certificate } from "./certificate.js";

/** The output of the ListCertificatesByCA operation. */
export type ListCertificatesByCaResponse = {
  certificates?: Certificate[];
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCertificatesByCaResponseProperties: s.Shape<ListCertificatesByCaResponse> = {
  certificates: s.optional(s.array(s.lazy(() => certificateInternalSchema))),
  nextMarker: s.optional(s.string()),
};

export const listCertificatesByCaResponseInternalSchema: Schema<ListCertificatesByCaResponse> =
  s.object<ListCertificatesByCaResponse>(listCertificatesByCaResponseProperties, {
    additionalProperties: s.json(),
  });

export const listCertificatesByCaResponseSchema: Schema<ListCertificatesByCaResponse> = s.lazySchema(() =>
  s.object<ListCertificatesByCaResponse>(
    {
      ...listCertificatesByCaResponseProperties,
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      nextMarker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
    },
    { additionalProperties: s.json() },
  ),
);
