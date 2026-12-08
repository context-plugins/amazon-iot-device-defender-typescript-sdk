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

export type FileLocationOtaUpdateFile = {
  stream?: StreamFileLocation;
  s3Location?: S3LocationFileLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fileLocationOtaUpdateFileProperties: s.Shape<FileLocationOtaUpdateFile> = {
  stream: s.optional(s.lazy(() => streamFileLocationInternalSchema)),
  s3Location: s.optional(s.lazy(() => s3LocationFileLocationInternalSchema)),
};

export const fileLocationOtaUpdateFileInternalSchema: Schema<FileLocationOtaUpdateFile> =
  s.object<FileLocationOtaUpdateFile>(fileLocationOtaUpdateFileProperties, {
    additionalProperties: s.json(),
  });

export const fileLocationOtaUpdateFileSchema: Schema<FileLocationOtaUpdateFile> = s.lazySchema(() =>
  s.object<FileLocationOtaUpdateFile>(
    {
      ...fileLocationOtaUpdateFileProperties,
      stream: s.optional(s.lazy(() => streamFileLocationSchema)),
      s3Location: s.optional(s.lazy(() => s3LocationFileLocationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
