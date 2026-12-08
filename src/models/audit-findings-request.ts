import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceIdentifierInternalSchema,
  resourceIdentifierSchema,
  type ResourceIdentifier,
} from "./resource-identifier.js";

export type AuditFindingsRequest = {
  /**
   * A filter to limit results to the audit with the specified ID. You must specify either the
   * taskId or the startTime and endTime, but not both.
   */
  taskId?: string;
  /**
   * An audit check name. Checks must be enabled for your account. (Use
   * <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those
   * that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are
   * enabled.)
   */
  checkName?: string;
  /** Information that identifies the noncompliant resource. */
  resourceIdentifier?: ResourceIdentifier;
  /** The maximum number of results to return at one time. The default is 25. */
  maxResults?: number;
  /** The token for the next set of results. */
  nextToken?: string;
  /**
   * A filter to limit results to those found after the specified time. You must specify either the
   * startTime and endTime or the taskId, but not both.
   */
  startTime?: Date;
  /**
   * A filter to limit results to those found before the specified time. You must specify either the
   * startTime and endTime or the taskId, but not both.
   */
  endTime?: Date;
  /**
   * Boolean flag indicating whether only the suppressed findings or the unsuppressed findings
   * should be listed. If this parameter isn't provided, the response will list both suppressed and
   * unsuppressed findings.
   */
  listSuppressedFindings?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditFindingsRequestProperties: s.Shape<AuditFindingsRequest> = {
  taskId: s.optional(s.string()),
  checkName: s.optional(s.string()),
  resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierInternalSchema)),
  maxResults: s.optional(s.int()),
  nextToken: s.optional(s.string()),
  startTime: s.optional(s.dateTime()),
  endTime: s.optional(s.dateTime()),
  listSuppressedFindings: s.optional(s.boolean()),
};

export const auditFindingsRequestInternalSchema: Schema<AuditFindingsRequest> =
  s.object<AuditFindingsRequest>(auditFindingsRequestProperties, { additionalProperties: s.json() });

export const auditFindingsRequestSchema: Schema<AuditFindingsRequest> = s.lazySchema(() =>
  s.object<AuditFindingsRequest>(
    {
      ...auditFindingsRequestProperties,
      taskId: s.optional(s.string().check(s.minLength(1), s.maxLength(40), s.pattern("[a-zA-Z0-9\\-]+"))),
      resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierSchema)),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
    },
    { additionalProperties: s.json() },
  ),
);
