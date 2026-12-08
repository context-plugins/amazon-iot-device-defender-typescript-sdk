import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Configuration for pre-signed S3 URLs. */
export type PresignedUrlConfig = {
  roleArn?: string;
  expiresInSec?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const presignedUrlConfigProperties: s.Shape<PresignedUrlConfig> = {
  roleArn: s.optional(s.string()),
  expiresInSec: s.optional(s.int()),
};

export const presignedUrlConfigInternalSchema: Schema<PresignedUrlConfig> = s.object<PresignedUrlConfig>(
  presignedUrlConfigProperties,
  { additionalProperties: s.json() },
);

export const presignedUrlConfigSchema: Schema<PresignedUrlConfig> = s.lazySchema(() =>
  s.object<PresignedUrlConfig>(
    {
      ...presignedUrlConfigProperties,
      roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
      expiresInSec: s.optional(s.int().check(s.gte(60), s.lte(3600))),
    },
    { additionalProperties: s.json() },
  ),
);
