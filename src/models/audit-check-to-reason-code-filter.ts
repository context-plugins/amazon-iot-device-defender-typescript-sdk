import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type AuditCheckToReasonCodeFilter = {
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, string[]>;
};

const auditCheckToReasonCodeFilterProperties: s.Shape<AuditCheckToReasonCodeFilter> = {};

export const auditCheckToReasonCodeFilterInternalSchema: Schema<AuditCheckToReasonCodeFilter> =
  s.object<AuditCheckToReasonCodeFilter>(auditCheckToReasonCodeFilterProperties, {
    additionalProperties: s.array(s.string()),
  });

export const auditCheckToReasonCodeFilterSchema: Schema<AuditCheckToReasonCodeFilter> = s.lazySchema(() =>
  s.object<AuditCheckToReasonCodeFilter>(auditCheckToReasonCodeFilterProperties, {
    additionalProperties: s.array(s.string()).check(s.minLength(1), s.maxLength(25)),
  }),
);
