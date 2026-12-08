import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authorizerSummaryInternalSchema,
  authorizerSummarySchema,
  type AuthorizerSummary,
} from "./authorizer-summary.js";

export type ListAuthorizersResponse = {
  authorizers?: AuthorizerSummary[];
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAuthorizersResponseProperties: s.Shape<ListAuthorizersResponse> = {
  authorizers: s.optional(s.array(s.lazy(() => authorizerSummaryInternalSchema))),
  nextMarker: s.optional(s.string()),
};

export const listAuthorizersResponseInternalSchema: Schema<ListAuthorizersResponse> =
  s.object<ListAuthorizersResponse>(listAuthorizersResponseProperties, { additionalProperties: s.json() });

export const listAuthorizersResponseSchema: Schema<ListAuthorizersResponse> = s.lazySchema(() =>
  s.object<ListAuthorizersResponse>(
    {
      ...listAuthorizersResponseProperties,
      authorizers: s.optional(s.array(s.lazy(() => authorizerSummarySchema))),
      nextMarker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
    },
    { additionalProperties: s.json() },
  ),
);
