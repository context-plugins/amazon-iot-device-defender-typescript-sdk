import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action that you want to apply to the device certificate. The only supported value is
 * <code>DEACTIVATE</code>.
 */
export const DeviceCertificateUpdateActionUpdateDeviceCertificateParams = {
  Deactivate: "DEACTIVATE",
} as const;
export type DeviceCertificateUpdateActionUpdateDeviceCertificateParams =
  | (typeof DeviceCertificateUpdateActionUpdateDeviceCertificateParams)[keyof typeof DeviceCertificateUpdateActionUpdateDeviceCertificateParams]
  | (string & {});

export const deviceCertificateUpdateActionUpdateDeviceCertificateParamsSchema: EnumSchema<DeviceCertificateUpdateActionUpdateDeviceCertificateParams> =
  s.enumOf<DeviceCertificateUpdateActionUpdateDeviceCertificateParams>(
    DeviceCertificateUpdateActionUpdateDeviceCertificateParams,
  );
