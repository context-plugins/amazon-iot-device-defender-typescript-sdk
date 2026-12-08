import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartDetectMitigationActionsTaskResponse = {
  taskId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const startDetectMitigationActionsTaskResponseProperties: s.Shape<StartDetectMitigationActionsTaskResponse> =
  {
    taskId: s.optional(s.string()),
  };

export const startDetectMitigationActionsTaskResponseInternalSchema: Schema<StartDetectMitigationActionsTaskResponse> =
  s.object<StartDetectMitigationActionsTaskResponse>(startDetectMitigationActionsTaskResponseProperties, {
    additionalProperties: s.json(),
  });

export const startDetectMitigationActionsTaskResponseSchema: Schema<StartDetectMitigationActionsTaskResponse> =
  s.lazySchema(() =>
    s.object<StartDetectMitigationActionsTaskResponse>(
      {
        ...startDetectMitigationActionsTaskResponseProperties,
        taskId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
      },
      { additionalProperties: s.json() },
    ),
  );
