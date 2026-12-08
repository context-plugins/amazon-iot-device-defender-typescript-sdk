import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthorizerConfigDescribeDomainConfigurationResponse = {
  defaultAuthorizerName?: string;
  allowAuthorizerOverride?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const authorizerConfigDescribeDomainConfigurationResponseProperties: s.Shape<AuthorizerConfigDescribeDomainConfigurationResponse> =
  {
    defaultAuthorizerName: s.optional(s.string()),
    allowAuthorizerOverride: s.optional(s.boolean()),
  };

export const authorizerConfigDescribeDomainConfigurationResponseInternalSchema: Schema<AuthorizerConfigDescribeDomainConfigurationResponse> =
  s.object<AuthorizerConfigDescribeDomainConfigurationResponse>(
    authorizerConfigDescribeDomainConfigurationResponseProperties,
    { additionalProperties: s.json() },
  );

export const authorizerConfigDescribeDomainConfigurationResponseSchema: Schema<AuthorizerConfigDescribeDomainConfigurationResponse> =
  s.lazySchema(() =>
    s.object<AuthorizerConfigDescribeDomainConfigurationResponse>(
      {
        ...authorizerConfigDescribeDomainConfigurationResponseProperties,
        defaultAuthorizerName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
