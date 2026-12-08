import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  caCertificateUpdateActionUpdateCaCertificateParamsSchema,
  type CaCertificateUpdateActionUpdateCaCertificateParams,
} from "./ca-certificate-update-action-update-ca-certificate-params.js";

export type UpdateCaCertificateParamsVariantCtvkrf = {
  action: CaCertificateUpdateActionUpdateCaCertificateParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCaCertificateParamsVariantCtvkrfSchema: Schema<UpdateCaCertificateParamsVariantCtvkrf> =
  s.object<UpdateCaCertificateParamsVariantCtvkrf>(
    {
      action: caCertificateUpdateActionUpdateCaCertificateParamsSchema,
    },
    { additionalProperties: s.json() },
  );
