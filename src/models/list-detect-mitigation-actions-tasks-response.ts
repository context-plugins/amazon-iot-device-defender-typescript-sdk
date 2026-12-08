import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectMitigationActionsTaskSummaryInternalSchema,
  detectMitigationActionsTaskSummarySchema,
  type DetectMitigationActionsTaskSummary,
} from "./detect-mitigation-actions-task-summary.js";

export type ListDetectMitigationActionsTasksResponse = {
  tasks?: DetectMitigationActionsTaskSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listDetectMitigationActionsTasksResponseProperties: s.Shape<ListDetectMitigationActionsTasksResponse> =
  {
    tasks: s.optional(s.array(s.lazy(() => detectMitigationActionsTaskSummaryInternalSchema))),
    nextToken: s.optional(s.string()),
  };

export const listDetectMitigationActionsTasksResponseInternalSchema: Schema<ListDetectMitigationActionsTasksResponse> =
  s.object<ListDetectMitigationActionsTasksResponse>(listDetectMitigationActionsTasksResponseProperties, {
    additionalProperties: s.json(),
  });

export const listDetectMitigationActionsTasksResponseSchema: Schema<ListDetectMitigationActionsTasksResponse> =
  s.lazySchema(() =>
    s.object<ListDetectMitigationActionsTasksResponse>(
      {
        ...listDetectMitigationActionsTasksResponseProperties,
        tasks: s.optional(s.array(s.lazy(() => detectMitigationActionsTaskSummarySchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
