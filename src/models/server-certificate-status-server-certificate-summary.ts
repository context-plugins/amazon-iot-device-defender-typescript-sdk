import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the server certificate. */
export const ServerCertificateStatusServerCertificateSummary = {
  Invalid: "INVALID",
  Valid: "VALID",
} as const;
export type ServerCertificateStatusServerCertificateSummary =
  | (typeof ServerCertificateStatusServerCertificateSummary)[keyof typeof ServerCertificateStatusServerCertificateSummary]
  | (string & {});

export const serverCertificateStatusServerCertificateSummarySchema: EnumSchema<ServerCertificateStatusServerCertificateSummary> =
  s.enumOf<ServerCertificateStatusServerCertificateSummary>(ServerCertificateStatusServerCertificateSummary);
