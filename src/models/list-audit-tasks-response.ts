import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditTaskMetadataInternalSchema,
  auditTaskMetadataSchema,
  type AuditTaskMetadata,
} from "./audit-task-metadata.js";

export type ListAuditTasksResponse = {
  tasks?: AuditTaskMetadata[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAuditTasksResponseProperties: s.Shape<ListAuditTasksResponse> = {
  tasks: s.optional(s.array(s.lazy(() => auditTaskMetadataInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listAuditTasksResponseInternalSchema: Schema<ListAuditTasksResponse> =
  s.object<ListAuditTasksResponse>(listAuditTasksResponseProperties, { additionalProperties: s.json() });

export const listAuditTasksResponseSchema: Schema<ListAuditTasksResponse> = s.lazySchema(() =>
  s.object<ListAuditTasksResponse>(
    {
      ...listAuditTasksResponseProperties,
      tasks: s.optional(s.array(s.lazy(() => auditTaskMetadataSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
