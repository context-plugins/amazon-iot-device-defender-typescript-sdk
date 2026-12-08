import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpUrlConfiguration = {
  confirmationUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const httpUrlConfigurationProperties: s.Shape<HttpUrlConfiguration> = {
  confirmationUrl: s.string(),
};

export const httpUrlConfigurationInternalSchema: Schema<HttpUrlConfiguration> =
  s.object<HttpUrlConfiguration>(httpUrlConfigurationProperties, { additionalProperties: s.json() });

export const httpUrlConfigurationSchema: Schema<HttpUrlConfiguration> = s.lazySchema(() =>
  s.object<HttpUrlConfiguration>(
    {
      ...httpUrlConfigurationProperties,
      confirmationUrl: s.string().check(s.maxLength(2000)),
    },
    { additionalProperties: s.json() },
  ),
);
