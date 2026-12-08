import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deviceCertificateUpdateActionUpdateDeviceCertificateParamsSchema,
  type DeviceCertificateUpdateActionUpdateDeviceCertificateParams,
} from "./device-certificate-update-action-update-device-certificate-params.js";

/**
 * Parameters to define a mitigation action that changes the state of the device certificate to
 * inactive.
 */
export type UpdateDeviceCertificateParams = {
  action: DeviceCertificateUpdateActionUpdateDeviceCertificateParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDeviceCertificateParamsSchema: Schema<UpdateDeviceCertificateParams> =
  s.object<UpdateDeviceCertificateParams>(
    {
      action: deviceCertificateUpdateActionUpdateDeviceCertificateParamsSchema,
    },
    { additionalProperties: s.json() },
  );
