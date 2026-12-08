import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceTypeVariantJfilndSchema,
  type ServiceTypeVariantJfilnd,
} from "./service-type-variant-jfilnd.js";

/**
 * <p>The summary of a domain configuration. A domain configuration specifies custom IoT-specific
 * information about a domain. A domain configuration can be associated with an Amazon Web
 * Services-managed domain (for example, dbc123defghijk.iot.us-west-2.amazonaws.com), a customer
 * managed domain, or a default endpoint.</p> <ul> <li> <p>Data</p> </li> <li> <p>Jobs</p> </li>
 * <li> <p>CredentialProvider</p> </li> </ul>
 */
export type DomainConfigurationSummary = {
  domainConfigurationName?: string;
  domainConfigurationArn?: string;
  serviceType?: ServiceTypeVariantJfilnd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const domainConfigurationSummaryProperties: s.Shape<DomainConfigurationSummary> = {
  domainConfigurationName: s.optional(s.string()),
  domainConfigurationArn: s.optional(s.string()),
  serviceType: s.optional(s.lazy(() => serviceTypeVariantJfilndSchema)),
};

export const domainConfigurationSummaryInternalSchema: Schema<DomainConfigurationSummary> =
  s.object<DomainConfigurationSummary>(domainConfigurationSummaryProperties, {
    additionalProperties: s.json(),
  });

export const domainConfigurationSummarySchema: Schema<DomainConfigurationSummary> = s.lazySchema(() =>
  s.object<DomainConfigurationSummary>(
    {
      ...domainConfigurationSummaryProperties,
      domainConfigurationName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w.:-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
