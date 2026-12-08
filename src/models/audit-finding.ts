import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditFindingSeverityAuditFindingSchema,
  type AuditFindingSeverityAuditFinding,
} from "./audit-finding-severity-audit-finding.js";
import {
  nonCompliantResourceAuditFindingInternalSchema,
  nonCompliantResourceAuditFindingSchema,
  type NonCompliantResourceAuditFinding,
} from "./non-compliant-resource-audit-finding.js";
import {
  relatedResourceInternalSchema,
  relatedResourceSchema,
  type RelatedResource,
} from "./related-resource.js";

/** The findings (results) of the audit. */
export type AuditFinding = {
  findingId?: string;
  taskId?: string;
  checkName?: string;
  taskStartTime?: Date;
  findingTime?: Date;
  severity?: AuditFindingSeverityAuditFinding;
  nonCompliantResource?: NonCompliantResourceAuditFinding;
  relatedResources?: RelatedResource[];
  reasonForNonCompliance?: string;
  reasonForNonComplianceCode?: string;
  isSuppressed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditFindingProperties: s.Shape<AuditFinding> = {
  findingId: s.optional(s.string()),
  taskId: s.optional(s.string()),
  checkName: s.optional(s.string()),
  taskStartTime: s.optional(s.dateTime()),
  findingTime: s.optional(s.dateTime()),
  severity: s.optional(s.lazy(() => auditFindingSeverityAuditFindingSchema)),
  nonCompliantResource: s.optional(s.lazy(() => nonCompliantResourceAuditFindingInternalSchema)),
  relatedResources: s.optional(s.array(s.lazy(() => relatedResourceInternalSchema))),
  reasonForNonCompliance: s.optional(s.string()),
  reasonForNonComplianceCode: s.optional(s.string()),
  isSuppressed: s.optional(s.boolean()),
};

export const auditFindingInternalSchema: Schema<AuditFinding> = s.object<AuditFinding>(
  auditFindingProperties,
  { additionalProperties: s.json() },
);

export const auditFindingSchema: Schema<AuditFinding> = s.lazySchema(() =>
  s.object<AuditFinding>(
    {
      ...auditFindingProperties,
      findingId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
      taskId: s.optional(s.string().check(s.minLength(1), s.maxLength(40), s.pattern("[a-zA-Z0-9\\-]+"))),
      nonCompliantResource: s.optional(s.lazy(() => nonCompliantResourceAuditFindingSchema)),
      relatedResources: s.optional(s.array(s.lazy(() => relatedResourceSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
