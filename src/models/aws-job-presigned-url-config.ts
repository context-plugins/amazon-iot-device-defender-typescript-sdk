import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.
 */
export type AwsJobPresignedUrlConfig = {
  expiresInSec?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsJobPresignedUrlConfigSchema: Schema<AwsJobPresignedUrlConfig> =
  s.object<AwsJobPresignedUrlConfig>(
    {
      expiresInSec: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
