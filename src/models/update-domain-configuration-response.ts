import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateDomainConfigurationResponse = {
  domainConfigurationName?: string;
  domainConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateDomainConfigurationResponseProperties: s.Shape<UpdateDomainConfigurationResponse> = {
  domainConfigurationName: s.optional(s.string()),
  domainConfigurationArn: s.optional(s.string()),
};

export const updateDomainConfigurationResponseInternalSchema: Schema<UpdateDomainConfigurationResponse> =
  s.object<UpdateDomainConfigurationResponse>(updateDomainConfigurationResponseProperties, {
    additionalProperties: s.json(),
  });

export const updateDomainConfigurationResponseSchema: Schema<UpdateDomainConfigurationResponse> =
  s.lazySchema(() =>
    s.object<UpdateDomainConfigurationResponse>(
      {
        ...updateDomainConfigurationResponseProperties,
        domainConfigurationName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w.:-]+")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
