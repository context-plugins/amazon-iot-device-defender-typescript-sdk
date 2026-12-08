import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectMitigationActionExecutionStatusDetectMitigationActionExecutionSchema,
  type DetectMitigationActionExecutionStatusDetectMitigationActionExecution,
} from "./detect-mitigation-action-execution-status-detect-mitigation-action-execution.js";

/** Describes which mitigation actions should be executed. */
export type DetectMitigationActionExecution = {
  taskId?: string;
  violationId?: string;
  actionName?: string;
  thingName?: string;
  executionStartDate?: Date;
  executionEndDate?: Date;
  status?: DetectMitigationActionExecutionStatusDetectMitigationActionExecution;
  errorCode?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const detectMitigationActionExecutionProperties: s.Shape<DetectMitigationActionExecution> = {
  taskId: s.optional(s.string()),
  violationId: s.optional(s.string()),
  actionName: s.optional(s.string()),
  thingName: s.optional(s.string()),
  executionStartDate: s.optional(s.dateTime()),
  executionEndDate: s.optional(s.dateTime()),
  status: s.optional(
    s.lazy(() => detectMitigationActionExecutionStatusDetectMitigationActionExecutionSchema),
  ),
  errorCode: s.optional(s.string()),
  message: s.optional(s.string()),
};

export const detectMitigationActionExecutionInternalSchema: Schema<DetectMitigationActionExecution> =
  s.object<DetectMitigationActionExecution>(detectMitigationActionExecutionProperties, {
    additionalProperties: s.json(),
  });

export const detectMitigationActionExecutionSchema: Schema<DetectMitigationActionExecution> = s.lazySchema(
  () =>
    s.object<DetectMitigationActionExecution>(
      {
        ...detectMitigationActionExecutionProperties,
        taskId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
        violationId: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9\\-]+")),
        ),
        actionName: s.optional(s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
        thingName: s.optional(s.string().check(s.minLength(1), s.maxLength(128))),
        message: s.optional(s.string().check(s.maxLength(2048))),
      },
      { additionalProperties: s.json() },
    ),
);
