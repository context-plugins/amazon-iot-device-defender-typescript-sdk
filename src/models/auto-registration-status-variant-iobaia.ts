import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the CA certificate configured for auto registration of device certificates. Valid values
 * are "ENABLE" and "DISABLE"
 */
export const AutoRegistrationStatusVariantIobaia = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type AutoRegistrationStatusVariantIobaia =
  | (typeof AutoRegistrationStatusVariantIobaia)[keyof typeof AutoRegistrationStatusVariantIobaia]
  | (string & {});

export const autoRegistrationStatusVariantIobaiaSchema: EnumSchema<AutoRegistrationStatusVariantIobaia> =
  s.enumOf<AutoRegistrationStatusVariantIobaia>(AutoRegistrationStatusVariantIobaia);
