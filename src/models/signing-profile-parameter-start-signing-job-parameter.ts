import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SigningProfileParameterStartSigningJobParameter = {
  certificateArn?: string;
  platform?: string;
  certificatePathOnDevice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signingProfileParameterStartSigningJobParameterSchema: Schema<SigningProfileParameterStartSigningJobParameter> =
  s.object<SigningProfileParameterStartSigningJobParameter>(
    {
      certificateArn: s.optional(s.string()),
      platform: s.optional(s.string()),
      certificatePathOnDevice: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
