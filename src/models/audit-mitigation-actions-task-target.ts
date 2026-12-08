import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditCheckToReasonCodeFilterInternalSchema,
  auditCheckToReasonCodeFilterSchema,
  type AuditCheckToReasonCodeFilter,
} from "./audit-check-to-reason-code-filter.js";

/**
 * Used in MitigationActionParams, this information identifies the target findings to which the
 * mitigation actions are applied. Only one entry appears.
 */
export type AuditMitigationActionsTaskTarget = {
  auditTaskId?: string;
  findingIds?: string[];
  auditCheckToReasonCodeFilter?: AuditCheckToReasonCodeFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditMitigationActionsTaskTargetProperties: s.Shape<AuditMitigationActionsTaskTarget> = {
  auditTaskId: s.optional(s.string()),
  findingIds: s.optional(s.array(s.string())),
  auditCheckToReasonCodeFilter: s.optional(s.lazy(() => auditCheckToReasonCodeFilterInternalSchema)),
};

export const auditMitigationActionsTaskTargetInternalSchema: Schema<AuditMitigationActionsTaskTarget> =
  s.object<AuditMitigationActionsTaskTarget>(auditMitigationActionsTaskTargetProperties, {
    additionalProperties: s.json(),
  });

export const auditMitigationActionsTaskTargetSchema: Schema<AuditMitigationActionsTaskTarget> = s.lazySchema(
  () =>
    s.object<AuditMitigationActionsTaskTarget>(
      {
        ...auditMitigationActionsTaskTargetProperties,
        auditTaskId: s.optional(
          s.string().check(s.minLength(1), s.maxLength(40), s.pattern("[a-zA-Z0-9\\-]+")),
        ),
        findingIds: s.optional(
          s
            .array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")))
            .check(s.minLength(1), s.maxLength(25)),
        ),
        auditCheckToReasonCodeFilter: s.optional(s.lazy(() => auditCheckToReasonCodeFilterSchema)),
      },
      { additionalProperties: s.json() },
    ),
);
