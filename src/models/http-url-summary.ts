import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpUrlSummary = {
  confirmationUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const httpUrlSummaryProperties: s.Shape<HttpUrlSummary> = {
  confirmationUrl: s.optional(s.string()),
};

export const httpUrlSummaryInternalSchema: Schema<HttpUrlSummary> = s.object<HttpUrlSummary>(
  httpUrlSummaryProperties,
  { additionalProperties: s.json() },
);

export const httpUrlSummarySchema: Schema<HttpUrlSummary> = s.lazySchema(() =>
  s.object<HttpUrlSummary>(
    {
      ...httpUrlSummaryProperties,
      confirmationUrl: s.optional(s.string().check(s.maxLength(2000))),
    },
    { additionalProperties: s.json() },
  ),
);
