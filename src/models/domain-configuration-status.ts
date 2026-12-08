import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DomainConfigurationStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DomainConfigurationStatus =
  | (typeof DomainConfigurationStatus)[keyof typeof DomainConfigurationStatus]
  | (string & {});

export const domainConfigurationStatusSchema: EnumSchema<DomainConfigurationStatus> =
  s.enumOf<DomainConfigurationStatus>(DomainConfigurationStatus);
