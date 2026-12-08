import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authSchema, type Auth } from "./auth.js";
import {
  httpActionHeaderInternalSchema,
  httpActionHeaderSchema,
  type HttpActionHeader,
} from "./http-action-header.js";

/** Send data to an HTTPS endpoint. */
export type HttpAction = {
  url: string;
  confirmationUrl?: string;
  headers?: HttpActionHeader[];
  auth?: Auth;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const httpActionProperties: s.Shape<HttpAction> = {
  url: s.string(),
  confirmationUrl: s.optional(s.string()),
  headers: s.optional(s.array(s.lazy(() => httpActionHeaderInternalSchema))),
  auth: s.optional(s.lazy(() => authSchema)),
};

export const httpActionInternalSchema: Schema<HttpAction> = s.object<HttpAction>(httpActionProperties, {
  additionalProperties: s.json(),
});

export const httpActionSchema: Schema<HttpAction> = s.lazySchema(() =>
  s.object<HttpAction>(
    {
      ...httpActionProperties,
      url: s.string().check(s.maxLength(2000)),
      confirmationUrl: s.optional(s.string().check(s.maxLength(2000))),
      headers: s.optional(
        s.array(s.lazy(() => httpActionHeaderSchema)).check(s.minLength(0), s.maxLength(100)),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
