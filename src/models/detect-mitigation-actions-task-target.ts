import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The target of a mitigation action task. */
export type DetectMitigationActionsTaskTarget = {
  violationIds?: string[];
  securityProfileName?: string;
  behaviorName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const detectMitigationActionsTaskTargetProperties: s.Shape<DetectMitigationActionsTaskTarget> = {
  violationIds: s.optional(s.array(s.string())),
  securityProfileName: s.optional(s.string()),
  behaviorName: s.optional(s.string()),
};

export const detectMitigationActionsTaskTargetInternalSchema: Schema<DetectMitigationActionsTaskTarget> =
  s.object<DetectMitigationActionsTaskTarget>(detectMitigationActionsTaskTargetProperties, {
    additionalProperties: s.json(),
  });

export const detectMitigationActionsTaskTargetSchema: Schema<DetectMitigationActionsTaskTarget> =
  s.lazySchema(() =>
    s.object<DetectMitigationActionsTaskTarget>(
      {
        ...detectMitigationActionsTaskTargetProperties,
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
