import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectMitigationActionsTaskStatusVariantBdmuteSchema,
  type DetectMitigationActionsTaskStatusVariantBdmute,
} from "./detect-mitigation-actions-task-status-variant-bdmute.js";
import {
  mitigationActionInternalSchema,
  mitigationActionSchema,
  type MitigationAction,
} from "./mitigation-action.js";
import {
  targetAwsIoTDetectApiInternalSchema,
  targetAwsIoTDetectApiSchema,
  type TargetAwsIoTDetectApi,
} from "./target-aws-io-tdetect-api.js";
import {
  taskStatisticsAwsIoTDetectApiSchema,
  type TaskStatisticsAwsIoTDetectApi,
} from "./task-statistics-aws-io-tdetect-api.js";
import {
  violationEventOccurrenceRangeVariantBzxlqdSchema,
  type ViolationEventOccurrenceRangeVariantBzxlqd,
} from "./violation-event-occurrence-range-variant-bzxlqd.js";

export type TaskSummary = {
  taskId?: string;
  taskStatus?: DetectMitigationActionsTaskStatusVariantBdmute;
  taskStartTime?: Date;
  taskEndTime?: Date;
  target?: TargetAwsIoTDetectApi;
  violationEventOccurrenceRange?: ViolationEventOccurrenceRangeVariantBzxlqd;
  onlyActiveViolationsIncluded?: boolean;
  suppressedAlertsIncluded?: boolean;
  actionsDefinition?: MitigationAction[];
  taskStatistics?: TaskStatisticsAwsIoTDetectApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const taskSummaryProperties: s.Shape<TaskSummary> = {
  taskId: s.optional(s.string()),
  taskStatus: s.optional(s.lazy(() => detectMitigationActionsTaskStatusVariantBdmuteSchema)),
  taskStartTime: s.optional(s.dateTime()),
  taskEndTime: s.optional(s.dateTime()),
  target: s.optional(s.lazy(() => targetAwsIoTDetectApiInternalSchema)),
  violationEventOccurrenceRange: s.optional(s.lazy(() => violationEventOccurrenceRangeVariantBzxlqdSchema)),
  onlyActiveViolationsIncluded: s.optional(s.boolean()),
  suppressedAlertsIncluded: s.optional(s.boolean()),
  actionsDefinition: s.optional(s.array(s.lazy(() => mitigationActionInternalSchema))),
  taskStatistics: s.optional(s.lazy(() => taskStatisticsAwsIoTDetectApiSchema)),
};

export const taskSummaryInternalSchema: Schema<TaskSummary> = s.object<TaskSummary>(taskSummaryProperties, {
  additionalProperties: s.json(),
});

export const taskSummarySchema: Schema<TaskSummary> = s.lazySchema(() =>
  s.object<TaskSummary>(
    {
      ...taskSummaryProperties,
      taskId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
      target: s.optional(s.lazy(() => targetAwsIoTDetectApiSchema)),
      actionsDefinition: s.optional(s.array(s.lazy(() => mitigationActionSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
