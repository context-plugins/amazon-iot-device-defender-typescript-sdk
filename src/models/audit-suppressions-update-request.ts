import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceIdentifierInternalSchema,
  resourceIdentifierSchema,
  type ResourceIdentifier,
} from "./resource-identifier.js";

export type AuditSuppressionsUpdateRequest = {
  /**
   * An audit check name. Checks must be enabled for your account. (Use
   * <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those
   * that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are
   * enabled.)
   */
  checkName: string;
  /** Information that identifies the noncompliant resource. */
  resourceIdentifier: ResourceIdentifier;
  /**
   * The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to.
   */
  expirationDate?: Date;
  /** Indicates whether a suppression should exist indefinitely or not. */
  suppressIndefinitely?: boolean;
  /** The description of the audit suppression. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditSuppressionsUpdateRequestProperties: s.Shape<AuditSuppressionsUpdateRequest> = {
  checkName: s.string(),
  resourceIdentifier: resourceIdentifierInternalSchema,
  expirationDate: s.optional(s.dateTime()),
  suppressIndefinitely: s.optional(s.boolean()),
  description: s.optional(s.string()),
};

export const auditSuppressionsUpdateRequestInternalSchema: Schema<AuditSuppressionsUpdateRequest> =
  s.object<AuditSuppressionsUpdateRequest>(auditSuppressionsUpdateRequestProperties, {
    additionalProperties: s.json(),
  });

export const auditSuppressionsUpdateRequestSchema: Schema<AuditSuppressionsUpdateRequest> = s.lazySchema(() =>
  s.object<AuditSuppressionsUpdateRequest>(
    {
      ...auditSuppressionsUpdateRequestProperties,
      resourceIdentifier: resourceIdentifierSchema,
      description: s.optional(s.string().check(s.maxLength(1000), s.pattern("[\\p{Graph}\\x20]*"))),
    },
    { additionalProperties: s.json() },
  ),
);
