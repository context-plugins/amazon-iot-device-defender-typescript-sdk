import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditDetailsInternalSchema, auditDetailsSchema, type AuditDetails } from "./audit-details.js";
import {
  auditTaskStatusDescribeAuditTaskResponseSchema,
  type AuditTaskStatusDescribeAuditTaskResponse,
} from "./audit-task-status-describe-audit-task-response.js";
import {
  auditTaskTypeDescribeAuditTaskResponseSchema,
  type AuditTaskTypeDescribeAuditTaskResponse,
} from "./audit-task-type-describe-audit-task-response.js";
import {
  taskStatisticsDescribeAuditTaskResponseSchema,
  type TaskStatisticsDescribeAuditTaskResponse,
} from "./task-statistics-describe-audit-task-response.js";

export type DescribeAuditTaskResponse = {
  taskStatus?: AuditTaskStatusDescribeAuditTaskResponse;
  taskType?: AuditTaskTypeDescribeAuditTaskResponse;
  taskStartTime?: Date;
  taskStatistics?: TaskStatisticsDescribeAuditTaskResponse;
  scheduledAuditName?: string;
  auditDetails?: AuditDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeAuditTaskResponseProperties: s.Shape<DescribeAuditTaskResponse> = {
  taskStatus: s.optional(s.lazy(() => auditTaskStatusDescribeAuditTaskResponseSchema)),
  taskType: s.optional(s.lazy(() => auditTaskTypeDescribeAuditTaskResponseSchema)),
  taskStartTime: s.optional(s.dateTime()),
  taskStatistics: s.optional(s.lazy(() => taskStatisticsDescribeAuditTaskResponseSchema)),
  scheduledAuditName: s.optional(s.string()),
  auditDetails: s.optional(s.lazy(() => auditDetailsInternalSchema)),
};

export const describeAuditTaskResponseInternalSchema: Schema<DescribeAuditTaskResponse> =
  s.object<DescribeAuditTaskResponse>(describeAuditTaskResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeAuditTaskResponseSchema: Schema<DescribeAuditTaskResponse> = s.lazySchema(() =>
  s.object<DescribeAuditTaskResponse>(
    {
      ...describeAuditTaskResponseProperties,
      scheduledAuditName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      ),
      auditDetails: s.optional(s.lazy(() => auditDetailsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
