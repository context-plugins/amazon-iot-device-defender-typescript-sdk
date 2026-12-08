import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  outgoingCertificateInternalSchema,
  outgoingCertificateSchema,
  type OutgoingCertificate,
} from "./outgoing-certificate.js";

/** The output from the ListOutgoingCertificates operation. */
export type ListOutgoingCertificatesResponse = {
  outgoingCertificates?: OutgoingCertificate[];
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listOutgoingCertificatesResponseProperties: s.Shape<ListOutgoingCertificatesResponse> = {
  outgoingCertificates: s.optional(s.array(s.lazy(() => outgoingCertificateInternalSchema))),
  nextMarker: s.optional(s.string()),
};

export const listOutgoingCertificatesResponseInternalSchema: Schema<ListOutgoingCertificatesResponse> =
  s.object<ListOutgoingCertificatesResponse>(listOutgoingCertificatesResponseProperties, {
    additionalProperties: s.json(),
  });

export const listOutgoingCertificatesResponseSchema: Schema<ListOutgoingCertificatesResponse> = s.lazySchema(
  () =>
    s.object<ListOutgoingCertificatesResponse>(
      {
        ...listOutgoingCertificatesResponseProperties,
        outgoingCertificates: s.optional(s.array(s.lazy(() => outgoingCertificateSchema))),
        nextMarker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
      },
      { additionalProperties: s.json() },
    ),
);
