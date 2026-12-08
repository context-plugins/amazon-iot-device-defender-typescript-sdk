import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamFileInternalSchema, streamFileSchema, type StreamFile } from "./stream-file.js";

export type StreamsRequestUpdateStream = {
  /** The description of the stream. */
  description?: string;
  /** The files associated with the stream. */
  files?: StreamFile[];
  /** An IAM role that allows the IoT service principal assumes to access your S3 files. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const streamsRequestUpdateStreamProperties: s.Shape<StreamsRequestUpdateStream> = {
  description: s.optional(s.string()),
  files: s.optional(s.array(s.lazy(() => streamFileInternalSchema))),
  roleArn: s.optional(s.string()),
};

export const streamsRequestUpdateStreamInternalSchema: Schema<StreamsRequestUpdateStream> =
  s.object<StreamsRequestUpdateStream>(streamsRequestUpdateStreamProperties, {
    additionalProperties: s.json(),
  });

export const streamsRequestUpdateStreamSchema: Schema<StreamsRequestUpdateStream> = s.lazySchema(() =>
  s.object<StreamsRequestUpdateStream>(
    {
      ...streamsRequestUpdateStreamProperties,
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
      files: s.optional(s.array(s.lazy(() => streamFileSchema)).check(s.minLength(1), s.maxLength(50))),
      roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
    },
    { additionalProperties: s.json() },
  ),
);
