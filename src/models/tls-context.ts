import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Specifies the TLS context to use for the test authorizer request. */
export type TlsContext = {
  serverName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tlsContextProperties: s.Shape<TlsContext> = {
  serverName: s.optional(s.string()),
};

export const tlsContextInternalSchema: Schema<TlsContext> = s.object<TlsContext>(tlsContextProperties, {
  additionalProperties: s.json(),
});

export const tlsContextSchema: Schema<TlsContext> = s.lazySchema(() =>
  s.object<TlsContext>(
    {
      ...tlsContextProperties,
      serverName: s.optional(s.string().check(s.minLength(1), s.maxLength(253), s.pattern("[\\s\\S]*"))),
    },
    { additionalProperties: s.json() },
  ),
);
