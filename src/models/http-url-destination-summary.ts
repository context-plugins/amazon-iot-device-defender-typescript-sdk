import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Information about an HTTP URL destination. */
export type HttpUrlDestinationSummary = {
  confirmationUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const httpUrlDestinationSummaryProperties: s.Shape<HttpUrlDestinationSummary> = {
  confirmationUrl: s.optional(s.string()),
};

export const httpUrlDestinationSummaryInternalSchema: Schema<HttpUrlDestinationSummary> =
  s.object<HttpUrlDestinationSummary>(httpUrlDestinationSummaryProperties, {
    additionalProperties: s.json(),
  });

export const httpUrlDestinationSummarySchema: Schema<HttpUrlDestinationSummary> = s.lazySchema(() =>
  s.object<HttpUrlDestinationSummary>(
    {
      ...httpUrlDestinationSummaryProperties,
      confirmationUrl: s.optional(s.string().check(s.maxLength(2000))),
    },
    { additionalProperties: s.json() },
  ),
);
