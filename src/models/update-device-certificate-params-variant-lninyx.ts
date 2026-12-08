import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deviceCertificateUpdateActionUpdateDeviceCertificateParamsSchema,
  type DeviceCertificateUpdateActionUpdateDeviceCertificateParams,
} from "./device-certificate-update-action-update-device-certificate-params.js";

export type UpdateDeviceCertificateParamsVariantLninyx = {
  action: DeviceCertificateUpdateActionUpdateDeviceCertificateParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDeviceCertificateParamsVariantLninyxSchema: Schema<UpdateDeviceCertificateParamsVariantLninyx> =
  s.object<UpdateDeviceCertificateParamsVariantLninyx>(
    {
      action: deviceCertificateUpdateActionUpdateDeviceCertificateParamsSchema,
    },
    { additionalProperties: s.json() },
  );
