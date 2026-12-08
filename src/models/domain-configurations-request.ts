import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authorizerConfigInternalSchema,
  authorizerConfigSchema,
  type AuthorizerConfig,
} from "./authorizer-config.js";
import {
  serviceTypeDomainConfigurationsRequestSchema,
  type ServiceTypeDomainConfigurationsRequest,
} from "./service-type-domain-configurations-request.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type DomainConfigurationsRequest = {
  /** The name of the domain. */
  domainName?: string;
  /**
   * The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently
   * you can specify only one certificate ARN. This value is not required for Amazon Web
   * Services-managed domains.
   */
  serverCertificateArns?: string[];
  /**
   * The certificate used to validate the server certificate and prove domain name ownership. This
   * certificate must be signed by a public certificate authority. This value is not required for
   * Amazon Web Services-managed domains.
   */
  validationCertificateArn?: string;
  /** An object that specifies the authorization service for a domain. */
  authorizerConfig?: AuthorizerConfig;
  /**
   * <p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core
   * currently supports only the <code>DATA</code> service type.</p> </note>
   */
  serviceType?: ServiceTypeDomainConfigurationsRequest;
  /**
   * <p>Metadata which can be used to manage the domain configuration.</p> <note> <p>For URI Request
   * parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line
   * parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the
   * cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const domainConfigurationsRequestProperties: s.Shape<DomainConfigurationsRequest> = {
  domainName: s.optional(s.string()),
  serverCertificateArns: s.optional(s.array(s.string())),
  validationCertificateArn: s.optional(s.string()),
  authorizerConfig: s.optional(s.lazy(() => authorizerConfigInternalSchema)),
  serviceType: s.optional(s.lazy(() => serviceTypeDomainConfigurationsRequestSchema)),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
};

export const domainConfigurationsRequestInternalSchema: Schema<DomainConfigurationsRequest> =
  s.object<DomainConfigurationsRequest>(domainConfigurationsRequestProperties, {
    additionalProperties: s.json(),
  });

export const domainConfigurationsRequestSchema: Schema<DomainConfigurationsRequest> = s.lazySchema(() =>
  s.object<DomainConfigurationsRequest>(
    {
      ...domainConfigurationsRequestProperties,
      domainName: s.optional(s.string().check(s.minLength(1), s.maxLength(253), s.pattern("[\\s\\S]*"))),
      serverCertificateArns: s.optional(
        s
          .array(
            s
              .string()
              .check(
                s.minLength(1),
                s.maxLength(2048),
                s.pattern(
                  "arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\\d{1}:\\d{12}:certificate/[a-zA-Z0-9/-]+",
                ),
              ),
          )
          .check(s.minLength(0), s.maxLength(1)),
      ),
      validationCertificateArn: s.optional(
        s
          .string()
          .check(
            s.minLength(1),
            s.maxLength(2048),
            s.pattern(
              "arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\\d{1}:\\d{12}:certificate/[a-zA-Z0-9/-]+",
            ),
          ),
      ),
      authorizerConfig: s.optional(s.lazy(() => authorizerConfigSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
