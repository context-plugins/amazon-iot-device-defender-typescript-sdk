import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetAwsIoTDetectApi = {
  violationIds?: string[];
  securityProfileName?: string;
  behaviorName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const targetAwsIoTDetectApiProperties: s.Shape<TargetAwsIoTDetectApi> = {
  violationIds: s.optional(s.array(s.string())),
  securityProfileName: s.optional(s.string()),
  behaviorName: s.optional(s.string()),
};

export const targetAwsIoTDetectApiInternalSchema: Schema<TargetAwsIoTDetectApi> =
  s.object<TargetAwsIoTDetectApi>(targetAwsIoTDetectApiProperties, { additionalProperties: s.json() });

export const targetAwsIoTDetectApiSchema: Schema<TargetAwsIoTDetectApi> = s.lazySchema(() =>
  s.object<TargetAwsIoTDetectApi>(
    {
      ...targetAwsIoTDetectApiProperties,
      violationIds: s.optional(
        s
          .array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9\\-]+")))
          .check(s.minLength(1), s.maxLength(25)),
      ),
      securityProfileName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      behaviorName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
