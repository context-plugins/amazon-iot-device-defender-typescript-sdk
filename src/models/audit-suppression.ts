import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceIdentifierInternalSchema,
  resourceIdentifierSchema,
  type ResourceIdentifier,
} from "./resource-identifier.js";

/** Filters out specific findings of a Device Defender audit. */
export type AuditSuppression = {
  /**
   * An audit check name. Checks must be enabled for your account. (Use
   * <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those
   * that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are
   * enabled.)
   */
  checkName: string;
  /** Information that identifies the noncompliant resource. */
  resourceIdentifier: ResourceIdentifier;
  expirationDate?: Date;
  suppressIndefinitely?: boolean;
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditSuppressionProperties: s.Shape<AuditSuppression> = {
  checkName: s.string(),
  resourceIdentifier: resourceIdentifierInternalSchema,
  expirationDate: s.optional(s.dateTime()),
  suppressIndefinitely: s.optional(s.boolean()),
  description: s.optional(s.string()),
};

export const auditSuppressionInternalSchema: Schema<AuditSuppression> = s.object<AuditSuppression>(
  auditSuppressionProperties,
  { additionalProperties: s.json() },
);

export const auditSuppressionSchema: Schema<AuditSuppression> = s.lazySchema(() =>
  s.object<AuditSuppression>(
    {
      ...auditSuppressionProperties,
      resourceIdentifier: resourceIdentifierSchema,
      description: s.optional(s.string().check(s.maxLength(1000), s.pattern("[\\p{Graph}\\x20]*"))),
    },
    { additionalProperties: s.json() },
  ),
);
