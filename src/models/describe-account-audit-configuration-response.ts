import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditCheckConfigurationsSchema,
  type AuditCheckConfigurations,
} from "./audit-check-configurations.js";
import {
  auditNotificationTargetConfigurationsInternalSchema,
  auditNotificationTargetConfigurationsSchema,
  type AuditNotificationTargetConfigurations,
} from "./audit-notification-target-configurations.js";

export type DescribeAccountAuditConfigurationResponse = {
  roleArn?: string;
  auditNotificationTargetConfigurations?: AuditNotificationTargetConfigurations;
  auditCheckConfigurations?: AuditCheckConfigurations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeAccountAuditConfigurationResponseProperties: s.Shape<DescribeAccountAuditConfigurationResponse> =
  {
    roleArn: s.optional(s.string()),
    auditNotificationTargetConfigurations: s.optional(
      s.lazy(() => auditNotificationTargetConfigurationsInternalSchema),
    ),
    auditCheckConfigurations: s.optional(s.lazy(() => auditCheckConfigurationsSchema)),
  };

export const describeAccountAuditConfigurationResponseInternalSchema: Schema<DescribeAccountAuditConfigurationResponse> =
  s.object<DescribeAccountAuditConfigurationResponse>(describeAccountAuditConfigurationResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeAccountAuditConfigurationResponseSchema: Schema<DescribeAccountAuditConfigurationResponse> =
  s.lazySchema(() =>
    s.object<DescribeAccountAuditConfigurationResponse>(
      {
        ...describeAccountAuditConfigurationResponseProperties,
        roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
        auditNotificationTargetConfigurations: s.optional(
          s.lazy(() => auditNotificationTargetConfigurationsSchema),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
