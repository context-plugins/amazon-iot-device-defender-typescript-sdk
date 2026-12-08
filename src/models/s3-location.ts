import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The S3 location. */
export type S3Location = {
  bucket?: string;
  key?: string;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const s3LocationProperties: s.Shape<S3Location> = {
  bucket: s.optional(s.string()),
  key: s.optional(s.string()),
  version: s.optional(s.string()),
};

export const s3LocationInternalSchema: Schema<S3Location> = s.object<S3Location>(s3LocationProperties, {
  additionalProperties: s.json(),
});

export const s3LocationSchema: Schema<S3Location> = s.lazySchema(() =>
  s.object<S3Location>(
    {
      ...s3LocationProperties,
      bucket: s.optional(s.string().check(s.minLength(1))),
      key: s.optional(s.string().check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);
