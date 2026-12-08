import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authorizerConfigDescribeDomainConfigurationResponseInternalSchema,
  authorizerConfigDescribeDomainConfigurationResponseSchema,
  type AuthorizerConfigDescribeDomainConfigurationResponse,
} from "./authorizer-config-describe-domain-configuration-response.js";
import {
  domainConfigurationStatusDescribeDomainConfigurationResponseSchema,
  type DomainConfigurationStatusDescribeDomainConfigurationResponse,
} from "./domain-configuration-status-describe-domain-configuration-response.js";
import {
  domainTypeDescribeDomainConfigurationResponseSchema,
  type DomainTypeDescribeDomainConfigurationResponse,
} from "./domain-type-describe-domain-configuration-response.js";
import {
  serverCertificateSummaryInternalSchema,
  serverCertificateSummarySchema,
  type ServerCertificateSummary,
} from "./server-certificate-summary.js";
import {
  serviceTypeVariantJfilndSchema,
  type ServiceTypeVariantJfilnd,
} from "./service-type-variant-jfilnd.js";

export type DescribeDomainConfigurationResponse = {
  domainConfigurationName?: string;
  domainConfigurationArn?: string;
  domainName?: string;
  serverCertificates?: ServerCertificateSummary[];
  authorizerConfig?: AuthorizerConfigDescribeDomainConfigurationResponse;
  domainConfigurationStatus?: DomainConfigurationStatusDescribeDomainConfigurationResponse;
  serviceType?: ServiceTypeVariantJfilnd;
  domainType?: DomainTypeDescribeDomainConfigurationResponse;
  lastStatusChangeDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeDomainConfigurationResponseProperties: s.Shape<DescribeDomainConfigurationResponse> = {
  domainConfigurationName: s.optional(s.string()),
  domainConfigurationArn: s.optional(s.string()),
  domainName: s.optional(s.string()),
  serverCertificates: s.optional(s.array(s.lazy(() => serverCertificateSummaryInternalSchema))),
  authorizerConfig: s.optional(
    s.lazy(() => authorizerConfigDescribeDomainConfigurationResponseInternalSchema),
  ),
  domainConfigurationStatus: s.optional(
    s.lazy(() => domainConfigurationStatusDescribeDomainConfigurationResponseSchema),
  ),
  serviceType: s.optional(s.lazy(() => serviceTypeVariantJfilndSchema)),
  domainType: s.optional(s.lazy(() => domainTypeDescribeDomainConfigurationResponseSchema)),
  lastStatusChangeDate: s.optional(s.dateTime()),
};

export const describeDomainConfigurationResponseInternalSchema: Schema<DescribeDomainConfigurationResponse> =
  s.object<DescribeDomainConfigurationResponse>(describeDomainConfigurationResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeDomainConfigurationResponseSchema: Schema<DescribeDomainConfigurationResponse> =
  s.lazySchema(() =>
    s.object<DescribeDomainConfigurationResponse>(
      {
        ...describeDomainConfigurationResponseProperties,
        domainConfigurationName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w.:-]+")),
        ),
        domainName: s.optional(s.string().check(s.minLength(1), s.maxLength(253), s.pattern("[\\s\\S]*"))),
        serverCertificates: s.optional(s.array(s.lazy(() => serverCertificateSummarySchema))),
        authorizerConfig: s.optional(s.lazy(() => authorizerConfigDescribeDomainConfigurationResponseSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
