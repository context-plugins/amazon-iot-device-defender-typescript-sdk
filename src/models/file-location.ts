import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3LocationFileLocationInternalSchema,
  s3LocationFileLocationSchema,
  type S3LocationFileLocation,
} from "./s3-location-file-location.js";
import {
  streamFileLocationInternalSchema,
  streamFileLocationSchema,
  type StreamFileLocation,
} from "./stream-file-location.js";

/** The location of the OTA update. */
export type FileLocation = {
  stream?: StreamFileLocation;
  s3Location?: S3LocationFileLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fileLocationProperties: s.Shape<FileLocation> = {
  stream: s.optional(s.lazy(() => streamFileLocationInternalSchema)),
  s3Location: s.optional(s.lazy(() => s3LocationFileLocationInternalSchema)),
};

export const fileLocationInternalSchema: Schema<FileLocation> = s.object<FileLocation>(
  fileLocationProperties,
  { additionalProperties: s.json() },
);

export const fileLocationSchema: Schema<FileLocation> = s.lazySchema(() =>
  s.object<FileLocation>(
    {
      ...fileLocationProperties,
      stream: s.optional(s.lazy(() => streamFileLocationSchema)),
      s3Location: s.optional(s.lazy(() => s3LocationFileLocationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
