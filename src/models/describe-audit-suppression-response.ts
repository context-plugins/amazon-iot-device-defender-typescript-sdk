import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceIdentifierInternalSchema,
  resourceIdentifierSchema,
  type ResourceIdentifier,
} from "./resource-identifier.js";

export type DescribeAuditSuppressionResponse = {
  /**
   * An audit check name. Checks must be enabled for your account. (Use
   * <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those
   * that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are
   * enabled.)
   */
  checkName?: string;
  /** Information that identifies the noncompliant resource. */
  resourceIdentifier?: ResourceIdentifier;
  expirationDate?: Date;
  suppressIndefinitely?: boolean;
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeAuditSuppressionResponseProperties: s.Shape<DescribeAuditSuppressionResponse> = {
  checkName: s.optional(s.string()),
  resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierInternalSchema)),
  expirationDate: s.optional(s.dateTime()),
  suppressIndefinitely: s.optional(s.boolean()),
  description: s.optional(s.string()),
};

export const describeAuditSuppressionResponseInternalSchema: Schema<DescribeAuditSuppressionResponse> =
  s.object<DescribeAuditSuppressionResponse>(describeAuditSuppressionResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeAuditSuppressionResponseSchema: Schema<DescribeAuditSuppressionResponse> = s.lazySchema(
  () =>
    s.object<DescribeAuditSuppressionResponse>(
      {
        ...describeAuditSuppressionResponseProperties,
        resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierSchema)),
        description: s.optional(s.string().check(s.maxLength(1000), s.pattern("[\\p{Graph}\\x20]*"))),
      },
      { additionalProperties: s.json() },
    ),
);
