import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditCheckToReasonCodeFilterInternalSchema,
  auditCheckToReasonCodeFilterSchema,
  type AuditCheckToReasonCodeFilter,
} from "./audit-check-to-reason-code-filter.js";

export type Target = {
  auditTaskId?: string;
  findingIds?: string[];
  auditCheckToReasonCodeFilter?: AuditCheckToReasonCodeFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const targetProperties: s.Shape<Target> = {
  auditTaskId: s.optional(s.string()),
  findingIds: s.optional(s.array(s.string())),
  auditCheckToReasonCodeFilter: s.optional(s.lazy(() => auditCheckToReasonCodeFilterInternalSchema)),
};

export const targetInternalSchema: Schema<Target> = s.object<Target>(targetProperties, {
  additionalProperties: s.json(),
});

export const targetSchema: Schema<Target> = s.lazySchema(() =>
  s.object<Target>(
    {
      ...targetProperties,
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
