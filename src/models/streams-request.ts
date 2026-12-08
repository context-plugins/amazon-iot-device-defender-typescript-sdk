import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamFileInternalSchema, streamFileSchema, type StreamFile } from "./stream-file.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type StreamsRequest = {
  /** A description of the stream. */
  description?: string;
  /** The files to stream. */
  files: StreamFile[];
  /** An IAM role that allows the IoT service principal to access your S3 files. */
  roleArn: string;
  /** Metadata which can be used to manage streams. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const streamsRequestProperties: s.Shape<StreamsRequest> = {
  description: s.optional(s.string()),
  files: s.array(s.lazy(() => streamFileInternalSchema)),
  roleArn: s.string(),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
};

export const streamsRequestInternalSchema: Schema<StreamsRequest> = s.object<StreamsRequest>(
  streamsRequestProperties,
  { additionalProperties: s.json() },
);

export const streamsRequestSchema: Schema<StreamsRequest> = s.lazySchema(() =>
  s.object<StreamsRequest>(
    {
      ...streamsRequestProperties,
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
      files: s.array(s.lazy(() => streamFileSchema)).check(s.minLength(1), s.maxLength(50)),
      roleArn: s.string().check(s.minLength(20), s.maxLength(2048)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
