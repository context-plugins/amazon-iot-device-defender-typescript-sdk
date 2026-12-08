import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditCheckConfigurationSchema, type AuditCheckConfiguration } from "./audit-check-configuration.js";
import {
  auditNotificationTargetInternalSchema,
  auditNotificationTargetSchema,
  type AuditNotificationTarget,
} from "./audit-notification-target.js";

export type AuditConfigurationRequest = {
  /**
   * The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information
   * about your devices, policies, certificates, and other items as required when performing an
   * audit.
   */
  roleArn?: string;
  /** Information about the targets to which audit notifications are sent. */
  auditNotificationTargetConfigurations?: Record<string, AuditNotificationTarget>;
  /**
   * <p>Specifies which audit checks are enabled and disabled for this account. Use
   * <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those
   * that are currently enabled.</p> <p>Some data collection might start immediately when certain
   * checks are enabled. When a check is disabled, any data collected so far in relation to the
   * check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You
   * must first delete the check from the scheduled audit or delete the scheduled audit itself.</p>
   * <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is
   * required and must specify at least one enabled check.</p>
   */
  auditCheckConfigurations?: Record<string, AuditCheckConfiguration>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditConfigurationRequestProperties: s.Shape<AuditConfigurationRequest> = {
  roleArn: s.optional(s.string()),
  auditNotificationTargetConfigurations: s.optional(
    s.record(
      s.string(),
      s.lazy(() => auditNotificationTargetInternalSchema),
    ),
  ),
  auditCheckConfigurations: s.optional(
    s.record(
      s.string(),
      s.lazy(() => auditCheckConfigurationSchema),
    ),
  ),
};

export const auditConfigurationRequestInternalSchema: Schema<AuditConfigurationRequest> =
  s.object<AuditConfigurationRequest>(auditConfigurationRequestProperties, {
    additionalProperties: s.json(),
  });

export const auditConfigurationRequestSchema: Schema<AuditConfigurationRequest> = s.lazySchema(() =>
  s.object<AuditConfigurationRequest>(
    {
      ...auditConfigurationRequestProperties,
      roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
      auditNotificationTargetConfigurations: s.optional(
        s.record(
          s.string(),
          s.lazy(() => auditNotificationTargetSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
