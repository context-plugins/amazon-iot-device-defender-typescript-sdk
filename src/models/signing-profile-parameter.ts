import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes the code-signing profile. */
export type SigningProfileParameter = {
  certificateArn?: string;
  platform?: string;
  certificatePathOnDevice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signingProfileParameterSchema: Schema<SigningProfileParameter> =
  s.object<SigningProfileParameter>(
    {
      certificateArn: s.optional(s.string()),
      platform: s.optional(s.string()),
      certificatePathOnDevice: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
