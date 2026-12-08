import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A summary of a stream. */
export type StreamSummary = {
  streamId?: string;
  streamArn?: string;
  streamVersion?: number;
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const streamSummaryProperties: s.Shape<StreamSummary> = {
  streamId: s.optional(s.string()),
  streamArn: s.optional(s.string()),
  streamVersion: s.optional(s.int()),
  description: s.optional(s.string()),
};

export const streamSummaryInternalSchema: Schema<StreamSummary> = s.object<StreamSummary>(
  streamSummaryProperties,
  { additionalProperties: s.json() },
);

export const streamSummarySchema: Schema<StreamSummary> = s.lazySchema(() =>
  s.object<StreamSummary>(
    {
      ...streamSummaryProperties,
      streamId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
      streamVersion: s.optional(s.int().check(s.gte(0), s.lte(65535))),
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
