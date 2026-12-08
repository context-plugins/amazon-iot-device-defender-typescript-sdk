import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  auditCheckDetailsInternalSchema,
  auditCheckDetailsSchema,
  type AuditCheckDetails,
} from "./audit-check-details.js";
import {
  auditCheckRunStatusVariantIncchiSchema,
  type AuditCheckRunStatusVariantIncchi,
} from "./audit-check-run-status-variant-incchi.js";

export type AuditDetails = {
  checkRunStatus?: AuditCheckRunStatusVariantIncchi;
  checkCompliant?: boolean;
  totalResourcesCount?: number;
  nonCompliantResourcesCount?: number;
  suppressedNonCompliantResourcesCount?: number;
  errorCode?: string;
  message?: string;
  /** Information about the audit check. */
  additionalProperties?: Record<string, AuditCheckDetails>;
};

const auditDetailsProperties: s.Shape<AuditDetails> = {
  checkRunStatus: s.optional(s.lazy(() => auditCheckRunStatusVariantIncchiSchema)),
  checkCompliant: s.optional(s.boolean()),
  totalResourcesCount: s.optional(s.int()),
  nonCompliantResourcesCount: s.optional(s.int()),
  suppressedNonCompliantResourcesCount: s.optional(s.int()),
  errorCode: s.optional(s.string()),
  message: s.optional(s.string()),
};

export const auditDetailsInternalSchema: Schema<AuditDetails> = s.object<AuditDetails>(
  auditDetailsProperties,
  { additionalProperties: auditCheckDetailsInternalSchema },
);

export const auditDetailsSchema: Schema<AuditDetails> = s.lazySchema(() =>
  s.object<AuditDetails>(
    {
      ...auditDetailsProperties,
      message: s.optional(s.string().check(s.maxLength(2048))),
    },
    { additionalProperties: auditCheckDetailsSchema },
  ),
);
