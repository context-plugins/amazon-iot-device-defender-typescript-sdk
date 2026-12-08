import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamFileInternalSchema, streamFileSchema, type StreamFile } from "./stream-file.js";

/** Information about a stream. */
export type StreamInfo = {
  streamId?: string;
  streamArn?: string;
  streamVersion?: number;
  description?: string;
  files?: StreamFile[];
  createdAt?: Date;
  lastUpdatedAt?: Date;
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const streamInfoProperties: s.Shape<StreamInfo> = {
  streamId: s.optional(s.string()),
  streamArn: s.optional(s.string()),
  streamVersion: s.optional(s.int()),
  description: s.optional(s.string()),
  files: s.optional(s.array(s.lazy(() => streamFileInternalSchema))),
  createdAt: s.optional(s.dateTime()),
  lastUpdatedAt: s.optional(s.dateTime()),
  roleArn: s.optional(s.string()),
};

export const streamInfoInternalSchema: Schema<StreamInfo> = s.object<StreamInfo>(streamInfoProperties, {
  additionalProperties: s.json(),
});

export const streamInfoSchema: Schema<StreamInfo> = s.lazySchema(() =>
  s.object<StreamInfo>(
    {
      ...streamInfoProperties,
      streamId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
      streamVersion: s.optional(s.int().check(s.gte(0), s.lte(65535))),
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
      files: s.optional(s.array(s.lazy(() => streamFileSchema)).check(s.minLength(1), s.maxLength(50))),
      roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
    },
    { additionalProperties: s.json() },
  ),
);
