import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The HTTP action header. */
export type HttpActionHeader = {
  key: string;
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const httpActionHeaderProperties: s.Shape<HttpActionHeader> = {
  key: s.string(),
  value: s.string(),
};

export const httpActionHeaderInternalSchema: Schema<HttpActionHeader> = s.object<HttpActionHeader>(
  httpActionHeaderProperties,
  { additionalProperties: s.json() },
);

export const httpActionHeaderSchema: Schema<HttpActionHeader> = s.lazySchema(() =>
  s.object<HttpActionHeader>(
    {
      ...httpActionHeaderProperties,
      key: s.string().check(s.minLength(1), s.maxLength(256)),
    },
    { additionalProperties: s.json() },
  ),
);
