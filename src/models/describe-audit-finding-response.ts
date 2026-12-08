import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditFindingInternalSchema, auditFindingSchema, type AuditFinding } from "./audit-finding.js";

export type DescribeAuditFindingResponse = {
  /** The findings (results) of the audit. */
  finding?: AuditFinding;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeAuditFindingResponseProperties: s.Shape<DescribeAuditFindingResponse> = {
  finding: s.optional(s.lazy(() => auditFindingInternalSchema)),
};

export const describeAuditFindingResponseInternalSchema: Schema<DescribeAuditFindingResponse> =
  s.object<DescribeAuditFindingResponse>(describeAuditFindingResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeAuditFindingResponseSchema: Schema<DescribeAuditFindingResponse> = s.lazySchema(() =>
  s.object<DescribeAuditFindingResponse>(
    {
      ...describeAuditFindingResponseProperties,
      finding: s.optional(s.lazy(() => auditFindingSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
