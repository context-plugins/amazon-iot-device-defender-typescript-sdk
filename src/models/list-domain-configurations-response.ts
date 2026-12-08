import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainConfigurationSummaryInternalSchema,
  domainConfigurationSummarySchema,
  type DomainConfigurationSummary,
} from "./domain-configuration-summary.js";

export type ListDomainConfigurationsResponse = {
  domainConfigurations?: DomainConfigurationSummary[];
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listDomainConfigurationsResponseProperties: s.Shape<ListDomainConfigurationsResponse> = {
  domainConfigurations: s.optional(s.array(s.lazy(() => domainConfigurationSummaryInternalSchema))),
  nextMarker: s.optional(s.string()),
};

export const listDomainConfigurationsResponseInternalSchema: Schema<ListDomainConfigurationsResponse> =
  s.object<ListDomainConfigurationsResponse>(listDomainConfigurationsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listDomainConfigurationsResponseSchema: Schema<ListDomainConfigurationsResponse> = s.lazySchema(
  () =>
    s.object<ListDomainConfigurationsResponse>(
      {
        ...listDomainConfigurationsResponseProperties,
        domainConfigurations: s.optional(s.array(s.lazy(() => domainConfigurationSummarySchema))),
        nextMarker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
      },
      { additionalProperties: s.json() },
    ),
);
