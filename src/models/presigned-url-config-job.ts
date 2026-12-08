import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PresignedUrlConfigJob = {
  roleArn?: string;
  expiresInSec?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const presignedUrlConfigJobProperties: s.Shape<PresignedUrlConfigJob> = {
  roleArn: s.optional(s.string()),
  expiresInSec: s.optional(s.int()),
};

export const presignedUrlConfigJobInternalSchema: Schema<PresignedUrlConfigJob> =
  s.object<PresignedUrlConfigJob>(presignedUrlConfigJobProperties, { additionalProperties: s.json() });

export const presignedUrlConfigJobSchema: Schema<PresignedUrlConfigJob> = s.lazySchema(() =>
  s.object<PresignedUrlConfigJob>(
    {
      ...presignedUrlConfigJobProperties,
      roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
      expiresInSec: s.optional(s.int().check(s.gte(60), s.lte(3600))),
    },
    { additionalProperties: s.json() },
  ),
);
