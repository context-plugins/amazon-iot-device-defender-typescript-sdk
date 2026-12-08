import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditMitigationActionsTaskTargetInternalSchema,
  auditMitigationActionsTaskTargetSchema,
  type AuditMitigationActionsTaskTarget,
} from "./audit-mitigation-actions-task-target.js";

export type AuditMitigationactionsTasksRequest = {
  /**
   * Used in MitigationActionParams, this information identifies the target findings to which the
   * mitigation actions are applied. Only one entry appears.
   */
  target: AuditMitigationActionsTaskTarget;
  /**
   * For an audit check, specifies which mitigation actions to apply. Those actions must be defined
   * in your Amazon Web Services accounts.
   */
  auditCheckToActionsMapping: Record<string, unknown>;
  /**
   * Each audit mitigation task must have a unique client request token. If you try to start a new
   * task with the same token as a task that already exists, an exception occurs. If you omit this
   * value, a unique client request token is generated automatically.
   */
  clientRequestToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditMitigationactionsTasksRequestProperties: s.Shape<AuditMitigationactionsTasksRequest> = {
  target: auditMitigationActionsTaskTargetInternalSchema,
  auditCheckToActionsMapping: s.record(s.string(), s.unknown()),
  clientRequestToken: s.string(),
};

export const auditMitigationactionsTasksRequestInternalSchema: Schema<AuditMitigationactionsTasksRequest> =
  s.object<AuditMitigationactionsTasksRequest>(auditMitigationactionsTasksRequestProperties, {
    additionalProperties: s.json(),
  });

export const auditMitigationactionsTasksRequestSchema: Schema<AuditMitigationactionsTasksRequest> =
  s.lazySchema(() =>
    s.object<AuditMitigationactionsTasksRequest>(
      {
        ...auditMitigationactionsTasksRequestProperties,
        target: auditMitigationActionsTaskTargetSchema,
        clientRequestToken: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("^[a-zA-Z0-9-_]+$")),
      },
      { additionalProperties: s.json() },
    ),
  );
