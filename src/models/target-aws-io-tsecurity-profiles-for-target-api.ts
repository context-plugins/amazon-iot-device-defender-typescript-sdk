import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetAwsIoTSecurityProfilesForTargetApi = {
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetAwsIoTSecurityProfilesForTargetApiSchema: Schema<TargetAwsIoTSecurityProfilesForTargetApi> =
  s.object<TargetAwsIoTSecurityProfilesForTargetApi>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
