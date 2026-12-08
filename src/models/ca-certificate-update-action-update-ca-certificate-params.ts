import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action that you want to apply to the CA certificate. The only supported value is
 * <code>DEACTIVATE</code>.
 */
export const CaCertificateUpdateActionUpdateCaCertificateParams = {
  Deactivate: "DEACTIVATE",
} as const;
export type CaCertificateUpdateActionUpdateCaCertificateParams =
  | (typeof CaCertificateUpdateActionUpdateCaCertificateParams)[keyof typeof CaCertificateUpdateActionUpdateCaCertificateParams]
  | (string & {});

export const caCertificateUpdateActionUpdateCaCertificateParamsSchema: EnumSchema<CaCertificateUpdateActionUpdateCaCertificateParams> =
  s.enumOf<CaCertificateUpdateActionUpdateCaCertificateParams>(
    CaCertificateUpdateActionUpdateCaCertificateParams,
  );
