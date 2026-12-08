import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceIdentifierInternalSchema,
  resourceIdentifierSchema,
  type ResourceIdentifier,
} from "./resource-identifier.js";

export type AuditSuppressionsDeleteRequest = {
  /**
   * An audit check name. Checks must be enabled for your account. (Use
   * <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those
   * that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are
   * enabled.)
   */
  checkName: string;
  /** Information that identifies the noncompliant resource. */
  resourceIdentifier: ResourceIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditSuppressionsDeleteRequestProperties: s.Shape<AuditSuppressionsDeleteRequest> = {
  checkName: s.string(),
  resourceIdentifier: resourceIdentifierInternalSchema,
};

export const auditSuppressionsDeleteRequestInternalSchema: Schema<AuditSuppressionsDeleteRequest> =
  s.object<AuditSuppressionsDeleteRequest>(auditSuppressionsDeleteRequestProperties, {
    additionalProperties: s.json(),
  });

export const auditSuppressionsDeleteRequestSchema: Schema<AuditSuppressionsDeleteRequest> = s.lazySchema(() =>
  s.object<AuditSuppressionsDeleteRequest>(
    {
      ...auditSuppressionsDeleteRequestProperties,
      resourceIdentifier: resourceIdentifierSchema,
    },
    { additionalProperties: s.json() },
  ),
);
