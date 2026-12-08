import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CaCertificateUpdateAction = {
  Deactivate: "DEACTIVATE",
} as const;
export type CaCertificateUpdateAction =
  | (typeof CaCertificateUpdateAction)[keyof typeof CaCertificateUpdateAction]
  | (string & {});

export const caCertificateUpdateActionSchema: EnumSchema<CaCertificateUpdateAction> =
  s.enumOf<CaCertificateUpdateAction>(CaCertificateUpdateAction);
