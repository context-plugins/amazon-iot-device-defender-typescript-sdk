import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3LocationStreamFile = {
  bucket?: string;
  key?: string;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const s3LocationStreamFileProperties: s.Shape<S3LocationStreamFile> = {
  bucket: s.optional(s.string()),
  key: s.optional(s.string()),
  version: s.optional(s.string()),
};

export const s3LocationStreamFileInternalSchema: Schema<S3LocationStreamFile> =
  s.object<S3LocationStreamFile>(s3LocationStreamFileProperties, { additionalProperties: s.json() });

export const s3LocationStreamFileSchema: Schema<S3LocationStreamFile> = s.lazySchema(() =>
  s.object<S3LocationStreamFile>(
    {
      ...s3LocationStreamFileProperties,
      bucket: s.optional(s.string().check(s.minLength(1))),
      key: s.optional(s.string().check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);
