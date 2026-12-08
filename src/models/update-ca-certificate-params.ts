import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  caCertificateUpdateActionUpdateCaCertificateParamsSchema,
  type CaCertificateUpdateActionUpdateCaCertificateParams,
} from "./ca-certificate-update-action-update-ca-certificate-params.js";

/**
 * Parameters to define a mitigation action that changes the state of the CA certificate to
 * inactive.
 */
export type UpdateCaCertificateParams = {
  action: CaCertificateUpdateActionUpdateCaCertificateParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCaCertificateParamsSchema: Schema<UpdateCaCertificateParams> =
  s.object<UpdateCaCertificateParams>(
    {
      action: caCertificateUpdateActionUpdateCaCertificateParamsSchema,
    },
    { additionalProperties: s.json() },
  );
