import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3LocationFileLocation = {
  bucket?: string;
  key?: string;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const s3LocationFileLocationProperties: s.Shape<S3LocationFileLocation> = {
  bucket: s.optional(s.string()),
  key: s.optional(s.string()),
  version: s.optional(s.string()),
};

export const s3LocationFileLocationInternalSchema: Schema<S3LocationFileLocation> =
  s.object<S3LocationFileLocation>(s3LocationFileLocationProperties, { additionalProperties: s.json() });

export const s3LocationFileLocationSchema: Schema<S3LocationFileLocation> = s.lazySchema(() =>
  s.object<S3LocationFileLocation>(
    {
      ...s3LocationFileLocationProperties,
      bucket: s.optional(s.string().check(s.minLength(1))),
      key: s.optional(s.string().check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);
