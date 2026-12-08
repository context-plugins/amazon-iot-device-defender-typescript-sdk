import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  auditNotificationTargetInternalSchema,
  auditNotificationTargetSchema,
  type AuditNotificationTarget,
} from "./audit-notification-target.js";

export type AuditNotificationTargetConfigurations = {
  targetArn?: string;
  roleArn?: string;
  enabled?: boolean;
  /** Information about the targets to which audit notifications are sent. */
  additionalProperties?: Record<string, AuditNotificationTarget>;
};

const auditNotificationTargetConfigurationsProperties: s.Shape<AuditNotificationTargetConfigurations> = {
  targetArn: s.optional(s.string()),
  roleArn: s.optional(s.string()),
  enabled: s.optional(s.boolean()),
};

export const auditNotificationTargetConfigurationsInternalSchema: Schema<AuditNotificationTargetConfigurations> =
  s.object<AuditNotificationTargetConfigurations>(auditNotificationTargetConfigurationsProperties, {
    additionalProperties: auditNotificationTargetInternalSchema,
  });

export const auditNotificationTargetConfigurationsSchema: Schema<AuditNotificationTargetConfigurations> =
  s.lazySchema(() =>
    s.object<AuditNotificationTargetConfigurations>(
      {
        ...auditNotificationTargetConfigurationsProperties,
        targetArn: s.optional(s.string().check(s.maxLength(2048))),
        roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
      },
      { additionalProperties: auditNotificationTargetSchema },
    ),
  );
