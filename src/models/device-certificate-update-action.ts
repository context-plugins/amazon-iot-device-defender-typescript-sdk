import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DeviceCertificateUpdateAction = {
  Deactivate: "DEACTIVATE",
} as const;
export type DeviceCertificateUpdateAction =
  | (typeof DeviceCertificateUpdateAction)[keyof typeof DeviceCertificateUpdateAction]
  | (string & {});

export const deviceCertificateUpdateActionSchema: EnumSchema<DeviceCertificateUpdateAction> =
  s.enumOf<DeviceCertificateUpdateAction>(DeviceCertificateUpdateAction);
