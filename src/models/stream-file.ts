import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3LocationStreamFileInternalSchema,
  s3LocationStreamFileSchema,
  type S3LocationStreamFile,
} from "./s3-location-stream-file.js";

/** Represents a file to stream. */
export type StreamFile = {
  fileId?: number;
  s3Location?: S3LocationStreamFile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const streamFileProperties: s.Shape<StreamFile> = {
  fileId: s.optional(s.int()),
  s3Location: s.optional(s.lazy(() => s3LocationStreamFileInternalSchema)),
};

export const streamFileInternalSchema: Schema<StreamFile> = s.object<StreamFile>(streamFileProperties, {
  additionalProperties: s.json(),
});

export const streamFileSchema: Schema<StreamFile> = s.lazySchema(() =>
  s.object<StreamFile>(
    {
      ...streamFileProperties,
      fileId: s.optional(s.int().check(s.gte(0), s.lte(255))),
      s3Location: s.optional(s.lazy(() => s3LocationStreamFileSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
