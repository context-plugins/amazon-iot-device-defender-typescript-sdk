import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartAuditMitigationActionsTaskResponse = {
  taskId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const startAuditMitigationActionsTaskResponseProperties: s.Shape<StartAuditMitigationActionsTaskResponse> = {
  taskId: s.optional(s.string()),
};

export const startAuditMitigationActionsTaskResponseInternalSchema: Schema<StartAuditMitigationActionsTaskResponse> =
  s.object<StartAuditMitigationActionsTaskResponse>(startAuditMitigationActionsTaskResponseProperties, {
    additionalProperties: s.json(),
  });

export const startAuditMitigationActionsTaskResponseSchema: Schema<StartAuditMitigationActionsTaskResponse> =
  s.lazySchema(() =>
    s.object<StartAuditMitigationActionsTaskResponse>(
      {
        ...startAuditMitigationActionsTaskResponseProperties,
        taskId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
      },
      { additionalProperties: s.json() },
    ),
  );
