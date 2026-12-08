import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditMitigationActionsTaskStatusAuditMitigationActionsTaskMetadataSchema,
  type AuditMitigationActionsTaskStatusAuditMitigationActionsTaskMetadata,
} from "./audit-mitigation-actions-task-status-audit-mitigation-actions-task-metadata.js";

/**
 * Information about an audit mitigation actions task that is returned by
 * <code>ListAuditMitigationActionsTasks</code>.
 */
export type AuditMitigationActionsTaskMetadata = {
  taskId?: string;
  startTime?: Date;
  taskStatus?: AuditMitigationActionsTaskStatusAuditMitigationActionsTaskMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditMitigationActionsTaskMetadataProperties: s.Shape<AuditMitigationActionsTaskMetadata> = {
  taskId: s.optional(s.string()),
  startTime: s.optional(s.dateTime()),
  taskStatus: s.optional(
    s.lazy(() => auditMitigationActionsTaskStatusAuditMitigationActionsTaskMetadataSchema),
  ),
};

export const auditMitigationActionsTaskMetadataInternalSchema: Schema<AuditMitigationActionsTaskMetadata> =
  s.object<AuditMitigationActionsTaskMetadata>(auditMitigationActionsTaskMetadataProperties, {
    additionalProperties: s.json(),
  });

export const auditMitigationActionsTaskMetadataSchema: Schema<AuditMitigationActionsTaskMetadata> =
  s.lazySchema(() =>
    s.object<AuditMitigationActionsTaskMetadata>(
      {
        ...auditMitigationActionsTaskMetadataProperties,
        taskId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
      },
      { additionalProperties: s.json() },
    ),
  );
