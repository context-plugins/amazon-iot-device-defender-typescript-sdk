import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceIdentifierInternalSchema,
  resourceIdentifierSchema,
  type ResourceIdentifier,
} from "./resource-identifier.js";

export type AuditSuppressionsCreateRequest = {
  /**
   * An audit check name. Checks must be enabled for your account. (Use
   * <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those
   * that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are
   * enabled.)
   */
  checkName: string;
  /** Information that identifies the noncompliant resource. */
  resourceIdentifier: ResourceIdentifier;
  /** The epoch timestamp in seconds at which this suppression expires. */
  expirationDate?: Date;
  /** Indicates whether a suppression should exist indefinitely or not. */
  suppressIndefinitely?: boolean;
  /** The description of the audit suppression. */
  description?: string;
  /**
   * Each audit supression must have a unique client request token. If you try to create a new audit
   * suppression with the same token as one that already exists, an exception occurs. If you omit
   * this value, Amazon Web Services SDKs will automatically generate a unique client request.
   */
  clientRequestToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditSuppressionsCreateRequestProperties: s.Shape<AuditSuppressionsCreateRequest> = {
  checkName: s.string(),
  resourceIdentifier: resourceIdentifierInternalSchema,
  expirationDate: s.optional(s.dateTime()),
  suppressIndefinitely: s.optional(s.boolean()),
  description: s.optional(s.string()),
  clientRequestToken: s.string(),
};

export const auditSuppressionsCreateRequestInternalSchema: Schema<AuditSuppressionsCreateRequest> =
  s.object<AuditSuppressionsCreateRequest>(auditSuppressionsCreateRequestProperties, {
    additionalProperties: s.json(),
  });

export const auditSuppressionsCreateRequestSchema: Schema<AuditSuppressionsCreateRequest> = s.lazySchema(() =>
  s.object<AuditSuppressionsCreateRequest>(
    {
      ...auditSuppressionsCreateRequestProperties,
      resourceIdentifier: resourceIdentifierSchema,
      description: s.optional(s.string().check(s.maxLength(1000), s.pattern("[\\p{Graph}\\x20]*"))),
      clientRequestToken: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("^[a-zA-Z0-9-_]+$")),
    },
    { additionalProperties: s.json() },
  ),
);
