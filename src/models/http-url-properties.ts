import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpUrlProperties = {
  confirmationUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const httpUrlPropertiesProperties: s.Shape<HttpUrlProperties> = {
  confirmationUrl: s.optional(s.string()),
};

export const httpUrlPropertiesInternalSchema: Schema<HttpUrlProperties> = s.object<HttpUrlProperties>(
  httpUrlPropertiesProperties,
  { additionalProperties: s.json() },
);

export const httpUrlPropertiesSchema: Schema<HttpUrlProperties> = s.lazySchema(() =>
  s.object<HttpUrlProperties>(
    {
      ...httpUrlPropertiesProperties,
      confirmationUrl: s.optional(s.string().check(s.maxLength(2000))),
    },
    { additionalProperties: s.json() },
  ),
);
