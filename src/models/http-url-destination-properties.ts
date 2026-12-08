import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** HTTP URL destination properties. */
export type HttpUrlDestinationProperties = {
  confirmationUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const httpUrlDestinationPropertiesProperties: s.Shape<HttpUrlDestinationProperties> = {
  confirmationUrl: s.optional(s.string()),
};

export const httpUrlDestinationPropertiesInternalSchema: Schema<HttpUrlDestinationProperties> =
  s.object<HttpUrlDestinationProperties>(httpUrlDestinationPropertiesProperties, {
    additionalProperties: s.json(),
  });

export const httpUrlDestinationPropertiesSchema: Schema<HttpUrlDestinationProperties> = s.lazySchema(() =>
  s.object<HttpUrlDestinationProperties>(
    {
      ...httpUrlDestinationPropertiesProperties,
      confirmationUrl: s.optional(s.string().check(s.maxLength(2000))),
    },
    { additionalProperties: s.json() },
  ),
);
