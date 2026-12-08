import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { headersInternalSchema, headersSchema, type Headers } from "./headers.js";

/** Specifies the HTTP context to use for the test authorizer request. */
export type HttpContext = {
  headers?: Headers;
  queryString?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const httpContextProperties: s.Shape<HttpContext> = {
  headers: s.optional(s.lazy(() => headersInternalSchema)),
  queryString: s.optional(s.string()),
};

export const httpContextInternalSchema: Schema<HttpContext> = s.object<HttpContext>(httpContextProperties, {
  additionalProperties: s.json(),
});

export const httpContextSchema: Schema<HttpContext> = s.lazySchema(() =>
  s.object<HttpContext>(
    {
      ...httpContextProperties,
      headers: s.optional(s.lazy(() => headersSchema)),
      queryString: s.optional(s.string().check(s.minLength(1), s.maxLength(4096), s.pattern("[\\s\\S]*"))),
    },
    { additionalProperties: s.json() },
  ),
);
