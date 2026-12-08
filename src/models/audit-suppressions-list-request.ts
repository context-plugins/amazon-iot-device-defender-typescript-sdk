import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceIdentifierInternalSchema,
  resourceIdentifierSchema,
  type ResourceIdentifier,
} from "./resource-identifier.js";

export type AuditSuppressionsListRequest = {
  /**
   * An audit check name. Checks must be enabled for your account. (Use
   * <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those
   * that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are
   * enabled.)
   */
  checkName?: string;
  /** Information that identifies the noncompliant resource. */
  resourceIdentifier?: ResourceIdentifier;
  /**
   * Determines whether suppressions are listed in ascending order by expiration date or not. If
   * parameter isn't provided, <code>ascendingOrder=true</code>.
   */
  ascendingOrder?: boolean;
  /** The token for the next set of results. */
  nextToken?: string;
  /** The maximum number of results to return at one time. The default is 25. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditSuppressionsListRequestProperties: s.Shape<AuditSuppressionsListRequest> = {
  checkName: s.optional(s.string()),
  resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierInternalSchema)),
  ascendingOrder: s.optional(s.boolean()),
  nextToken: s.optional(s.string()),
  maxResults: s.optional(s.int()),
};

export const auditSuppressionsListRequestInternalSchema: Schema<AuditSuppressionsListRequest> =
  s.object<AuditSuppressionsListRequest>(auditSuppressionsListRequestProperties, {
    additionalProperties: s.json(),
  });

export const auditSuppressionsListRequestSchema: Schema<AuditSuppressionsListRequest> = s.lazySchema(() =>
  s.object<AuditSuppressionsListRequest>(
    {
      ...auditSuppressionsListRequestProperties,
      resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierSchema)),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
    },
    { additionalProperties: s.json() },
  ),
);
