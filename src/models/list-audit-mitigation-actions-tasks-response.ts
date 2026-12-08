import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditMitigationActionsTaskMetadataInternalSchema,
  auditMitigationActionsTaskMetadataSchema,
  type AuditMitigationActionsTaskMetadata,
} from "./audit-mitigation-actions-task-metadata.js";

export type ListAuditMitigationActionsTasksResponse = {
  tasks?: AuditMitigationActionsTaskMetadata[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAuditMitigationActionsTasksResponseProperties: s.Shape<ListAuditMitigationActionsTasksResponse> = {
  tasks: s.optional(s.array(s.lazy(() => auditMitigationActionsTaskMetadataInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listAuditMitigationActionsTasksResponseInternalSchema: Schema<ListAuditMitigationActionsTasksResponse> =
  s.object<ListAuditMitigationActionsTasksResponse>(listAuditMitigationActionsTasksResponseProperties, {
    additionalProperties: s.json(),
  });

export const listAuditMitigationActionsTasksResponseSchema: Schema<ListAuditMitigationActionsTasksResponse> =
  s.lazySchema(() =>
    s.object<ListAuditMitigationActionsTasksResponse>(
      {
        ...listAuditMitigationActionsTasksResponseProperties,
        tasks: s.optional(s.array(s.lazy(() => auditMitigationActionsTaskMetadataSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
