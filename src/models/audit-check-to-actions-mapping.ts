import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type AuditCheckToActionsMapping = {
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, string[]>;
};

const auditCheckToActionsMappingProperties: s.Shape<AuditCheckToActionsMapping> = {};

export const auditCheckToActionsMappingInternalSchema: Schema<AuditCheckToActionsMapping> =
  s.object<AuditCheckToActionsMapping>(auditCheckToActionsMappingProperties, {
    additionalProperties: s.array(s.string()),
  });

export const auditCheckToActionsMappingSchema: Schema<AuditCheckToActionsMapping> = s.lazySchema(() =>
  s.object<AuditCheckToActionsMapping>(auditCheckToActionsMappingProperties, {
    additionalProperties: s
      .array(s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")))
      .check(s.minLength(1), s.maxLength(5)),
  }),
);
