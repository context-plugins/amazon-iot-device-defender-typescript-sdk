import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditTaskStatusAuditTaskMetadataSchema,
  type AuditTaskStatusAuditTaskMetadata,
} from "./audit-task-status-audit-task-metadata.js";
import {
  auditTaskTypeAuditTaskMetadataSchema,
  type AuditTaskTypeAuditTaskMetadata,
} from "./audit-task-type-audit-task-metadata.js";

/** The audits that were performed. */
export type AuditTaskMetadata = {
  taskId?: string;
  taskStatus?: AuditTaskStatusAuditTaskMetadata;
  taskType?: AuditTaskTypeAuditTaskMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditTaskMetadataProperties: s.Shape<AuditTaskMetadata> = {
  taskId: s.optional(s.string()),
  taskStatus: s.optional(s.lazy(() => auditTaskStatusAuditTaskMetadataSchema)),
  taskType: s.optional(s.lazy(() => auditTaskTypeAuditTaskMetadataSchema)),
};

export const auditTaskMetadataInternalSchema: Schema<AuditTaskMetadata> = s.object<AuditTaskMetadata>(
  auditTaskMetadataProperties,
  { additionalProperties: s.json() },
);

export const auditTaskMetadataSchema: Schema<AuditTaskMetadata> = s.lazySchema(() =>
  s.object<AuditTaskMetadata>(
    {
      ...auditTaskMetadataProperties,
      taskId: s.optional(s.string().check(s.minLength(1), s.maxLength(40), s.pattern("[a-zA-Z0-9\\-]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
