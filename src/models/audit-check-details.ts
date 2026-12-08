import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditCheckRunStatusVariantIncchiSchema,
  type AuditCheckRunStatusVariantIncchi,
} from "./audit-check-run-status-variant-incchi.js";

/** Information about the audit check. */
export type AuditCheckDetails = {
  checkRunStatus?: AuditCheckRunStatusVariantIncchi;
  checkCompliant?: boolean;
  totalResourcesCount?: number;
  nonCompliantResourcesCount?: number;
  suppressedNonCompliantResourcesCount?: number;
  errorCode?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditCheckDetailsProperties: s.Shape<AuditCheckDetails> = {
  checkRunStatus: s.optional(s.lazy(() => auditCheckRunStatusVariantIncchiSchema)),
  checkCompliant: s.optional(s.boolean()),
  totalResourcesCount: s.optional(s.int()),
  nonCompliantResourcesCount: s.optional(s.int()),
  suppressedNonCompliantResourcesCount: s.optional(s.int()),
  errorCode: s.optional(s.string()),
  message: s.optional(s.string()),
};

export const auditCheckDetailsInternalSchema: Schema<AuditCheckDetails> = s.object<AuditCheckDetails>(
  auditCheckDetailsProperties,
  { additionalProperties: s.json() },
);

export const auditCheckDetailsSchema: Schema<AuditCheckDetails> = s.lazySchema(() =>
  s.object<AuditCheckDetails>(
    {
      ...auditCheckDetailsProperties,
      message: s.optional(s.string().check(s.maxLength(2048))),
    },
    { additionalProperties: s.json() },
  ),
);
