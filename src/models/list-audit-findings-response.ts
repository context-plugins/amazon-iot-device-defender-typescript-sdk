import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditFindingInternalSchema, auditFindingSchema, type AuditFinding } from "./audit-finding.js";

export type ListAuditFindingsResponse = {
  findings?: AuditFinding[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAuditFindingsResponseProperties: s.Shape<ListAuditFindingsResponse> = {
  findings: s.optional(s.array(s.lazy(() => auditFindingInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listAuditFindingsResponseInternalSchema: Schema<ListAuditFindingsResponse> =
  s.object<ListAuditFindingsResponse>(listAuditFindingsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listAuditFindingsResponseSchema: Schema<ListAuditFindingsResponse> = s.lazySchema(() =>
  s.object<ListAuditFindingsResponse>(
    {
      ...listAuditFindingsResponseProperties,
      findings: s.optional(s.array(s.lazy(() => auditFindingSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
