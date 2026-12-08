import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartOnDemandAuditTaskResponse = {
  taskId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const startOnDemandAuditTaskResponseProperties: s.Shape<StartOnDemandAuditTaskResponse> = {
  taskId: s.optional(s.string()),
};

export const startOnDemandAuditTaskResponseInternalSchema: Schema<StartOnDemandAuditTaskResponse> =
  s.object<StartOnDemandAuditTaskResponse>(startOnDemandAuditTaskResponseProperties, {
    additionalProperties: s.json(),
  });

export const startOnDemandAuditTaskResponseSchema: Schema<StartOnDemandAuditTaskResponse> = s.lazySchema(() =>
  s.object<StartOnDemandAuditTaskResponse>(
    {
      ...startOnDemandAuditTaskResponseProperties,
      taskId: s.optional(s.string().check(s.minLength(1), s.maxLength(40), s.pattern("[a-zA-Z0-9\\-]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
