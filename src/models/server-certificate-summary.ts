import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serverCertificateStatusServerCertificateSummarySchema,
  type ServerCertificateStatusServerCertificateSummary,
} from "./server-certificate-status-server-certificate-summary.js";

/** An object that contains information about a server certificate. */
export type ServerCertificateSummary = {
  serverCertificateArn?: string;
  serverCertificateStatus?: ServerCertificateStatusServerCertificateSummary;
  serverCertificateStatusDetail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const serverCertificateSummaryProperties: s.Shape<ServerCertificateSummary> = {
  serverCertificateArn: s.optional(s.string()),
  serverCertificateStatus: s.optional(s.lazy(() => serverCertificateStatusServerCertificateSummarySchema)),
  serverCertificateStatusDetail: s.optional(s.string()),
};

export const serverCertificateSummaryInternalSchema: Schema<ServerCertificateSummary> =
  s.object<ServerCertificateSummary>(serverCertificateSummaryProperties, { additionalProperties: s.json() });

export const serverCertificateSummarySchema: Schema<ServerCertificateSummary> = s.lazySchema(() =>
  s.object<ServerCertificateSummary>(
    {
      ...serverCertificateSummaryProperties,
      serverCertificateArn: s.optional(
        s
          .string()
          .check(
            s.minLength(1),
            s.maxLength(2048),
            s.pattern(
              "arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\\d{1}:\\d{12}:certificate/[a-zA-Z0-9/-]+",
            ),
          ),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
