import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes a group of files that can be streamed. */
export type Stream = {
  streamId?: string;
  fileId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const streamProperties: s.Shape<Stream> = {
  streamId: s.optional(s.string()),
  fileId: s.optional(s.int()),
};

export const streamInternalSchema: Schema<Stream> = s.object<Stream>(streamProperties, {
  additionalProperties: s.json(),
});

export const streamSchema: Schema<Stream> = s.lazySchema(() =>
  s.object<Stream>(
    {
      ...streamProperties,
      streamId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
      fileId: s.optional(s.int().check(s.gte(0), s.lte(255))),
    },
    { additionalProperties: s.json() },
  ),
);
