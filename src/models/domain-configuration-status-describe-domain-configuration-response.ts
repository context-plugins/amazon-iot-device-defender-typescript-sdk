import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A Boolean value that specifies the current state of the domain configuration. */
export const DomainConfigurationStatusDescribeDomainConfigurationResponse = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DomainConfigurationStatusDescribeDomainConfigurationResponse =
  | (typeof DomainConfigurationStatusDescribeDomainConfigurationResponse)[keyof typeof DomainConfigurationStatusDescribeDomainConfigurationResponse]
  | (string & {});

export const domainConfigurationStatusDescribeDomainConfigurationResponseSchema: EnumSchema<DomainConfigurationStatusDescribeDomainConfigurationResponse> =
  s.enumOf<DomainConfigurationStatusDescribeDomainConfigurationResponse>(
    DomainConfigurationStatusDescribeDomainConfigurationResponse,
  );
