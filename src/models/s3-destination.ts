import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes the location of updated firmware in S3. */
export type S3Destination = {
  bucket?: string;
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const s3DestinationProperties: s.Shape<S3Destination> = {
  bucket: s.optional(s.string()),
  prefix: s.optional(s.string()),
};

export const s3DestinationInternalSchema: Schema<S3Destination> = s.object<S3Destination>(
  s3DestinationProperties,
  { additionalProperties: s.json() },
);

export const s3DestinationSchema: Schema<S3Destination> = s.lazySchema(() =>
  s.object<S3Destination>(
    {
      ...s3DestinationProperties,
      bucket: s.optional(s.string().check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);
