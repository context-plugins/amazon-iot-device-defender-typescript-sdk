import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authorizerConfigInternalSchema,
  authorizerConfigSchema,
  type AuthorizerConfig,
} from "./authorizer-config.js";
import {
  domainConfigurationStatusDomainConfigurationsRequestSchema,
  type DomainConfigurationStatusDomainConfigurationsRequest,
} from "./domain-configuration-status-domain-configurations-request.js";

export type DomainConfigurationsRequestUpdateDomainConfiguration = {
  /** An object that specifies the authorization service for a domain. */
  authorizerConfig?: AuthorizerConfig;
  /** The status to which the domain configuration should be updated. */
  domainConfigurationStatus?: DomainConfigurationStatusDomainConfigurationsRequest;
  /** Removes the authorization configuration from a domain. */
  removeAuthorizerConfig?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const domainConfigurationsRequestUpdateDomainConfigurationProperties: s.Shape<DomainConfigurationsRequestUpdateDomainConfiguration> =
  {
    authorizerConfig: s.optional(s.lazy(() => authorizerConfigInternalSchema)),
    domainConfigurationStatus: s.optional(
      s.lazy(() => domainConfigurationStatusDomainConfigurationsRequestSchema),
    ),
    removeAuthorizerConfig: s.optional(s.boolean()),
  };

export const domainConfigurationsRequestUpdateDomainConfigurationInternalSchema: Schema<DomainConfigurationsRequestUpdateDomainConfiguration> =
  s.object<DomainConfigurationsRequestUpdateDomainConfiguration>(
    domainConfigurationsRequestUpdateDomainConfigurationProperties,
    { additionalProperties: s.json() },
  );

export const domainConfigurationsRequestUpdateDomainConfigurationSchema: Schema<DomainConfigurationsRequestUpdateDomainConfiguration> =
  s.lazySchema(() =>
    s.object<DomainConfigurationsRequestUpdateDomainConfiguration>(
      {
        ...domainConfigurationsRequestUpdateDomainConfigurationProperties,
        authorizerConfig: s.optional(s.lazy(() => authorizerConfigSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
