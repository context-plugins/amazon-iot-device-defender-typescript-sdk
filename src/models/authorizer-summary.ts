import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The authorizer summary. */
export type AuthorizerSummary = {
  authorizerName?: string;
  authorizerArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const authorizerSummaryProperties: s.Shape<AuthorizerSummary> = {
  authorizerName: s.optional(s.string()),
  authorizerArn: s.optional(s.string()),
};

export const authorizerSummaryInternalSchema: Schema<AuthorizerSummary> = s.object<AuthorizerSummary>(
  authorizerSummaryProperties,
  { additionalProperties: s.json() },
);

export const authorizerSummarySchema: Schema<AuthorizerSummary> = s.lazySchema(() =>
  s.object<AuthorizerSummary>(
    {
      ...authorizerSummaryProperties,
      authorizerName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+"))),
      authorizerArn: s.optional(s.string().check(s.maxLength(2048))),
    },
    { additionalProperties: s.json() },
  ),
);
