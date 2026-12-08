import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditCheckToActionsMappingInternalSchema,
  auditCheckToActionsMappingSchema,
  type AuditCheckToActionsMapping,
} from "./audit-check-to-actions-mapping.js";
import {
  auditMitigationActionsTaskStatusDescribeAuditMitigationActionsTaskResponseSchema,
  type AuditMitigationActionsTaskStatusDescribeAuditMitigationActionsTaskResponse,
} from "./audit-mitigation-actions-task-status-describe-audit-mitigation-actions-task-response.js";
import {
  mitigationActionInternalSchema,
  mitigationActionSchema,
  type MitigationAction,
} from "./mitigation-action.js";
import { targetInternalSchema, targetSchema, type Target } from "./target.js";
import {
  taskStatisticsDescribeAuditMitigationActionsTaskResponseSchema,
  type TaskStatisticsDescribeAuditMitigationActionsTaskResponse,
} from "./task-statistics-describe-audit-mitigation-actions-task-response.js";

export type DescribeAuditMitigationActionsTaskResponse = {
  taskStatus?: AuditMitigationActionsTaskStatusDescribeAuditMitigationActionsTaskResponse;
  startTime?: Date;
  endTime?: Date;
  taskStatistics?: TaskStatisticsDescribeAuditMitigationActionsTaskResponse;
  target?: Target;
  auditCheckToActionsMapping?: AuditCheckToActionsMapping;
  actionsDefinition?: MitigationAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeAuditMitigationActionsTaskResponseProperties: s.Shape<DescribeAuditMitigationActionsTaskResponse> =
  {
    taskStatus: s.optional(
      s.lazy(() => auditMitigationActionsTaskStatusDescribeAuditMitigationActionsTaskResponseSchema),
    ),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    taskStatistics: s.optional(s.lazy(() => taskStatisticsDescribeAuditMitigationActionsTaskResponseSchema)),
    target: s.optional(s.lazy(() => targetInternalSchema)),
    auditCheckToActionsMapping: s.optional(s.lazy(() => auditCheckToActionsMappingInternalSchema)),
    actionsDefinition: s.optional(s.array(s.lazy(() => mitigationActionInternalSchema))),
  };

export const describeAuditMitigationActionsTaskResponseInternalSchema: Schema<DescribeAuditMitigationActionsTaskResponse> =
  s.object<DescribeAuditMitigationActionsTaskResponse>(describeAuditMitigationActionsTaskResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeAuditMitigationActionsTaskResponseSchema: Schema<DescribeAuditMitigationActionsTaskResponse> =
  s.lazySchema(() =>
    s.object<DescribeAuditMitigationActionsTaskResponse>(
      {
        ...describeAuditMitigationActionsTaskResponseProperties,
        target: s.optional(s.lazy(() => targetSchema)),
        auditCheckToActionsMapping: s.optional(s.lazy(() => auditCheckToActionsMappingSchema)),
        actionsDefinition: s.optional(s.array(s.lazy(() => mitigationActionSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
