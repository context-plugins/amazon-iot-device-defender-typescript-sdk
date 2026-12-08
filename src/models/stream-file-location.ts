import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StreamFileLocation = {
  streamId?: string;
  fileId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const streamFileLocationProperties: s.Shape<StreamFileLocation> = {
  streamId: s.optional(s.string()),
  fileId: s.optional(s.int()),
};

export const streamFileLocationInternalSchema: Schema<StreamFileLocation> = s.object<StreamFileLocation>(
  streamFileLocationProperties,
  { additionalProperties: s.json() },
);

export const streamFileLocationSchema: Schema<StreamFileLocation> = s.lazySchema(() =>
  s.object<StreamFileLocation>(
    {
      ...streamFileLocationProperties,
      streamId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
      fileId: s.optional(s.int().check(s.gte(0), s.lte(255))),
    },
    { additionalProperties: s.json() },
  ),
);
