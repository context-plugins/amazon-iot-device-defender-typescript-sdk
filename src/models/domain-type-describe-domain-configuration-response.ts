import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the domain. */
export const DomainTypeDescribeDomainConfigurationResponse = {
  Endpoint: "ENDPOINT",
  AwsManaged: "AWS_MANAGED",
  CustomerManaged: "CUSTOMER_MANAGED",
} as const;
export type DomainTypeDescribeDomainConfigurationResponse =
  | (typeof DomainTypeDescribeDomainConfigurationResponse)[keyof typeof DomainTypeDescribeDomainConfigurationResponse]
  | (string & {});

export const domainTypeDescribeDomainConfigurationResponseSchema: EnumSchema<DomainTypeDescribeDomainConfigurationResponse> =
  s.enumOf<DomainTypeDescribeDomainConfigurationResponse>(DomainTypeDescribeDomainConfigurationResponse);
