import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDomainConfigurationResponse = {
  domainConfigurationName?: string;
  domainConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createDomainConfigurationResponseProperties: s.Shape<CreateDomainConfigurationResponse> = {
  domainConfigurationName: s.optional(s.string()),
  domainConfigurationArn: s.optional(s.string()),
};

export const createDomainConfigurationResponseInternalSchema: Schema<CreateDomainConfigurationResponse> =
  s.object<CreateDomainConfigurationResponse>(createDomainConfigurationResponseProperties, {
    additionalProperties: s.json(),
  });

export const createDomainConfigurationResponseSchema: Schema<CreateDomainConfigurationResponse> =
  s.lazySchema(() =>
    s.object<CreateDomainConfigurationResponse>(
      {
        ...createDomainConfigurationResponseProperties,
        domainConfigurationName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w.-]+")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
