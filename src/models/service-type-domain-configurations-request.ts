import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * <p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core
 * currently supports only the <code>DATA</code> service type.</p> </note>
 */
export const ServiceTypeDomainConfigurationsRequest = {
  Data: "DATA",
  CredentialProvider: "CREDENTIAL_PROVIDER",
  Jobs: "JOBS",
} as const;
export type ServiceTypeDomainConfigurationsRequest =
  | (typeof ServiceTypeDomainConfigurationsRequest)[keyof typeof ServiceTypeDomainConfigurationsRequest]
  | (string & {});

export const serviceTypeDomainConfigurationsRequestSchema: EnumSchema<ServiceTypeDomainConfigurationsRequest> =
  s.enumOf<ServiceTypeDomainConfigurationsRequest>(ServiceTypeDomainConfigurationsRequest);
