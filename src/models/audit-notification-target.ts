import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Information about the targets to which audit notifications are sent. */
export type AuditNotificationTarget = {
  targetArn?: string;
  roleArn?: string;
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditNotificationTargetProperties: s.Shape<AuditNotificationTarget> = {
  targetArn: s.optional(s.string()),
  roleArn: s.optional(s.string()),
  enabled: s.optional(s.boolean()),
};

export const auditNotificationTargetInternalSchema: Schema<AuditNotificationTarget> =
  s.object<AuditNotificationTarget>(auditNotificationTargetProperties, { additionalProperties: s.json() });

export const auditNotificationTargetSchema: Schema<AuditNotificationTarget> = s.lazySchema(() =>
  s.object<AuditNotificationTarget>(
    {
      ...auditNotificationTargetProperties,
      targetArn: s.optional(s.string().check(s.maxLength(2048))),
      roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
    },
    { additionalProperties: s.json() },
  ),
);
