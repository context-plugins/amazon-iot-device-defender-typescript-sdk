import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateStreamResponse = {
  streamId?: string;
  streamArn?: string;
  description?: string;
  streamVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createStreamResponseProperties: s.Shape<CreateStreamResponse> = {
  streamId: s.optional(s.string()),
  streamArn: s.optional(s.string()),
  description: s.optional(s.string()),
  streamVersion: s.optional(s.int()),
};

export const createStreamResponseInternalSchema: Schema<CreateStreamResponse> =
  s.object<CreateStreamResponse>(createStreamResponseProperties, { additionalProperties: s.json() });

export const createStreamResponseSchema: Schema<CreateStreamResponse> = s.lazySchema(() =>
  s.object<CreateStreamResponse>(
    {
      ...createStreamResponseProperties,
      streamId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
      streamVersion: s.optional(s.int().check(s.gte(0), s.lte(65535))),
    },
    { additionalProperties: s.json() },
  ),
);
