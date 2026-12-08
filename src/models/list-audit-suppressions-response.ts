import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditSuppressionInternalSchema,
  auditSuppressionSchema,
  type AuditSuppression,
} from "./audit-suppression.js";

export type ListAuditSuppressionsResponse = {
  suppressions?: AuditSuppression[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAuditSuppressionsResponseProperties: s.Shape<ListAuditSuppressionsResponse> = {
  suppressions: s.optional(s.array(s.lazy(() => auditSuppressionInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listAuditSuppressionsResponseInternalSchema: Schema<ListAuditSuppressionsResponse> =
  s.object<ListAuditSuppressionsResponse>(listAuditSuppressionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listAuditSuppressionsResponseSchema: Schema<ListAuditSuppressionsResponse> = s.lazySchema(() =>
  s.object<ListAuditSuppressionsResponse>(
    {
      ...listAuditSuppressionsResponseProperties,
      suppressions: s.optional(s.array(s.lazy(() => auditSuppressionSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
