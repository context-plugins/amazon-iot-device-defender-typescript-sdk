import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditMitigationActionExecutionMetadataInternalSchema,
  auditMitigationActionExecutionMetadataSchema,
  type AuditMitigationActionExecutionMetadata,
} from "./audit-mitigation-action-execution-metadata.js";

export type ListAuditMitigationActionsExecutionsResponse = {
  actionsExecutions?: AuditMitigationActionExecutionMetadata[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAuditMitigationActionsExecutionsResponseProperties: s.Shape<ListAuditMitigationActionsExecutionsResponse> =
  {
    actionsExecutions: s.optional(
      s.array(s.lazy(() => auditMitigationActionExecutionMetadataInternalSchema)),
    ),
    nextToken: s.optional(s.string()),
  };

export const listAuditMitigationActionsExecutionsResponseInternalSchema: Schema<ListAuditMitigationActionsExecutionsResponse> =
  s.object<ListAuditMitigationActionsExecutionsResponse>(
    listAuditMitigationActionsExecutionsResponseProperties,
    { additionalProperties: s.json() },
  );

export const listAuditMitigationActionsExecutionsResponseSchema: Schema<ListAuditMitigationActionsExecutionsResponse> =
  s.lazySchema(() =>
    s.object<ListAuditMitigationActionsExecutionsResponse>(
      {
        ...listAuditMitigationActionsExecutionsResponseProperties,
        actionsExecutions: s.optional(s.array(s.lazy(() => auditMitigationActionExecutionMetadataSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
