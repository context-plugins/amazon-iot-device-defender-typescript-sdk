import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskSummaryInternalSchema, taskSummarySchema, type TaskSummary } from "./task-summary.js";

export type DescribeDetectMitigationActionsTaskResponse = {
  taskSummary?: TaskSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeDetectMitigationActionsTaskResponseProperties: s.Shape<DescribeDetectMitigationActionsTaskResponse> =
  {
    taskSummary: s.optional(s.lazy(() => taskSummaryInternalSchema)),
  };

export const describeDetectMitigationActionsTaskResponseInternalSchema: Schema<DescribeDetectMitigationActionsTaskResponse> =
  s.object<DescribeDetectMitigationActionsTaskResponse>(
    describeDetectMitigationActionsTaskResponseProperties,
    { additionalProperties: s.json() },
  );

export const describeDetectMitigationActionsTaskResponseSchema: Schema<DescribeDetectMitigationActionsTaskResponse> =
  s.lazySchema(() =>
    s.object<DescribeDetectMitigationActionsTaskResponse>(
      {
        ...describeDetectMitigationActionsTaskResponseProperties,
        taskSummary: s.optional(s.lazy(() => taskSummarySchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
