import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditMitigationActionsExecutionStatusAuditMitigationActionExecutionMetadataSchema,
  type AuditMitigationActionsExecutionStatusAuditMitigationActionExecutionMetadata,
} from "./audit-mitigation-actions-execution-status-audit-mitigation-action-execution-metadata.js";

/**
 * Returned by ListAuditMitigationActionsTask, this object contains information that describes a
 * mitigation action that has been started.
 */
export type AuditMitigationActionExecutionMetadata = {
  taskId?: string;
  findingId?: string;
  actionName?: string;
  actionId?: string;
  status?: AuditMitigationActionsExecutionStatusAuditMitigationActionExecutionMetadata;
  startTime?: Date;
  endTime?: Date;
  errorCode?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditMitigationActionExecutionMetadataProperties: s.Shape<AuditMitigationActionExecutionMetadata> = {
  taskId: s.optional(s.string()),
  findingId: s.optional(s.string()),
  actionName: s.optional(s.string()),
  actionId: s.optional(s.string()),
  status: s.optional(
    s.lazy(() => auditMitigationActionsExecutionStatusAuditMitigationActionExecutionMetadataSchema),
  ),
  startTime: s.optional(s.dateTime()),
  endTime: s.optional(s.dateTime()),
  errorCode: s.optional(s.string()),
  message: s.optional(s.string()),
};

export const auditMitigationActionExecutionMetadataInternalSchema: Schema<AuditMitigationActionExecutionMetadata> =
  s.object<AuditMitigationActionExecutionMetadata>(auditMitigationActionExecutionMetadataProperties, {
    additionalProperties: s.json(),
  });

export const auditMitigationActionExecutionMetadataSchema: Schema<AuditMitigationActionExecutionMetadata> =
  s.lazySchema(() =>
    s.object<AuditMitigationActionExecutionMetadata>(
      {
        ...auditMitigationActionExecutionMetadataProperties,
        taskId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
        findingId: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        ),
        actionName: s.optional(s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
        message: s.optional(s.string().check(s.maxLength(2048))),
      },
      { additionalProperties: s.json() },
    ),
  );
