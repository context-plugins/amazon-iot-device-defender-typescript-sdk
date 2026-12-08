import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3DestinationDestination = {
  bucket?: string;
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const s3DestinationDestinationProperties: s.Shape<S3DestinationDestination> = {
  bucket: s.optional(s.string()),
  prefix: s.optional(s.string()),
};

export const s3DestinationDestinationInternalSchema: Schema<S3DestinationDestination> =
  s.object<S3DestinationDestination>(s3DestinationDestinationProperties, { additionalProperties: s.json() });

export const s3DestinationDestinationSchema: Schema<S3DestinationDestination> = s.lazySchema(() =>
  s.object<S3DestinationDestination>(
    {
      ...s3DestinationDestinationProperties,
      bucket: s.optional(s.string().check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);
