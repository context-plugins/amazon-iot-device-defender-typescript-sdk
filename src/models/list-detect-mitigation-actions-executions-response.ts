import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectMitigationActionExecutionInternalSchema,
  detectMitigationActionExecutionSchema,
  type DetectMitigationActionExecution,
} from "./detect-mitigation-action-execution.js";

export type ListDetectMitigationActionsExecutionsResponse = {
  actionsExecutions?: DetectMitigationActionExecution[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listDetectMitigationActionsExecutionsResponseProperties: s.Shape<ListDetectMitigationActionsExecutionsResponse> =
  {
    actionsExecutions: s.optional(s.array(s.lazy(() => detectMitigationActionExecutionInternalSchema))),
    nextToken: s.optional(s.string()),
  };

export const listDetectMitigationActionsExecutionsResponseInternalSchema: Schema<ListDetectMitigationActionsExecutionsResponse> =
  s.object<ListDetectMitigationActionsExecutionsResponse>(
    listDetectMitigationActionsExecutionsResponseProperties,
    { additionalProperties: s.json() },
  );

export const listDetectMitigationActionsExecutionsResponseSchema: Schema<ListDetectMitigationActionsExecutionsResponse> =
  s.lazySchema(() =>
    s.object<ListDetectMitigationActionsExecutionsResponse>(
      {
        ...listDetectMitigationActionsExecutionsResponseProperties,
        actionsExecutions: s.optional(s.array(s.lazy(() => detectMitigationActionExecutionSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
