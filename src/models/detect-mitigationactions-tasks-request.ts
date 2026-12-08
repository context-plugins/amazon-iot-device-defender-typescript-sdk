import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectMitigationActionsTaskTargetInternalSchema,
  detectMitigationActionsTaskTargetSchema,
  type DetectMitigationActionsTaskTarget,
} from "./detect-mitigation-actions-task-target.js";
import {
  violationEventOccurrenceRangeDetectMitigationactionsTasksRequestSchema,
  type ViolationEventOccurrenceRangeDetectMitigationactionsTasksRequest,
} from "./violation-event-occurrence-range-detect-mitigationactions-tasks-request.js";

export type DetectMitigationactionsTasksRequest = {
  /** The target of a mitigation action task. */
  target: DetectMitigationActionsTaskTarget;
  /** The actions to be performed when a device has unexpected behavior. */
  actions: string[];
  /** Specifies the time period of which violation events occurred between. */
  violationEventOccurrenceRange?: ViolationEventOccurrenceRangeDetectMitigationactionsTasksRequest;
  /** Specifies to list only active violations. */
  includeOnlyActiveViolations?: boolean;
  /** Specifies to include suppressed alerts. */
  includeSuppressedAlerts?: boolean;
  /**
   * Each mitigation action task must have a unique client request token. If you try to create a new
   * task with the same token as a task that already exists, an exception occurs. If you omit this
   * value, Amazon Web Services SDKs will automatically generate a unique client request.
   */
  clientRequestToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const detectMitigationactionsTasksRequestProperties: s.Shape<DetectMitigationactionsTasksRequest> = {
  target: detectMitigationActionsTaskTargetInternalSchema,
  actions: s.array(s.string()),
  violationEventOccurrenceRange: s.optional(
    s.lazy(() => violationEventOccurrenceRangeDetectMitigationactionsTasksRequestSchema),
  ),
  includeOnlyActiveViolations: s.optional(s.boolean()),
  includeSuppressedAlerts: s.optional(s.boolean()),
  clientRequestToken: s.string(),
};

export const detectMitigationactionsTasksRequestInternalSchema: Schema<DetectMitigationactionsTasksRequest> =
  s.object<DetectMitigationactionsTasksRequest>(detectMitigationactionsTasksRequestProperties, {
    additionalProperties: s.json(),
  });

export const detectMitigationactionsTasksRequestSchema: Schema<DetectMitigationactionsTasksRequest> =
  s.lazySchema(() =>
    s.object<DetectMitigationactionsTasksRequest>(
      {
        ...detectMitigationactionsTasksRequestProperties,
        target: detectMitigationActionsTaskTargetSchema,
        actions: s
          .array(s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")))
          .check(s.minLength(1), s.maxLength(5)),
        clientRequestToken: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("^[a-zA-Z0-9-_]+$")),
      },
      { additionalProperties: s.json() },
    ),
  );
