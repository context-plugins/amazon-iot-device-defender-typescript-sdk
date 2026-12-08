import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** HTTP URL destination configuration used by the topic rule's HTTP action. */
export type HttpUrlDestinationConfiguration = {
  confirmationUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const httpUrlDestinationConfigurationProperties: s.Shape<HttpUrlDestinationConfiguration> = {
  confirmationUrl: s.string(),
};

export const httpUrlDestinationConfigurationInternalSchema: Schema<HttpUrlDestinationConfiguration> =
  s.object<HttpUrlDestinationConfiguration>(httpUrlDestinationConfigurationProperties, {
    additionalProperties: s.json(),
  });

export const httpUrlDestinationConfigurationSchema: Schema<HttpUrlDestinationConfiguration> = s.lazySchema(
  () =>
    s.object<HttpUrlDestinationConfiguration>(
      {
        ...httpUrlDestinationConfigurationProperties,
        confirmationUrl: s.string().check(s.maxLength(2000)),
      },
      { additionalProperties: s.json() },
    ),
);
