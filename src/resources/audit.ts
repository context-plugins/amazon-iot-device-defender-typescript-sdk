import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  auditConfigurationRequestInternalSchema,
  type AuditConfigurationRequest,
} from "../models/audit-configuration-request.js";
import {
  auditFindingsRequestInternalSchema,
  type AuditFindingsRequest,
} from "../models/audit-findings-request.js";
import {
  auditMitigationActionsExecutionStatusSchema,
  type AuditMitigationActionsExecutionStatus,
} from "../models/audit-mitigation-actions-execution-status.js";
import {
  auditMitigationActionsTaskStatusSchema,
  type AuditMitigationActionsTaskStatus,
} from "../models/audit-mitigation-actions-task-status.js";
import {
  auditMitigationactionsTasksRequestInternalSchema,
  auditMitigationactionsTasksRequestSchema,
  type AuditMitigationactionsTasksRequest,
} from "../models/audit-mitigationactions-tasks-request.js";
import {
  auditScheduledauditsRequestUpdateScheduledAuditInternalSchema,
  auditScheduledauditsRequestUpdateScheduledAuditSchema,
  type AuditScheduledauditsRequestUpdateScheduledAudit,
} from "../models/audit-scheduledaudits-request-update-scheduled-audit.js";
import {
  auditScheduledauditsRequestInternalSchema,
  auditScheduledauditsRequestSchema,
  type AuditScheduledauditsRequest,
} from "../models/audit-scheduledaudits-request.js";
import {
  auditSuppressionsCreateRequestInternalSchema,
  type AuditSuppressionsCreateRequest,
} from "../models/audit-suppressions-create-request.js";
import {
  auditSuppressionsDeleteRequestInternalSchema,
  type AuditSuppressionsDeleteRequest,
} from "../models/audit-suppressions-delete-request.js";
import {
  auditSuppressionsDescribeRequestInternalSchema,
  type AuditSuppressionsDescribeRequest,
} from "../models/audit-suppressions-describe-request.js";
import {
  auditSuppressionsListRequestInternalSchema,
  type AuditSuppressionsListRequest,
} from "../models/audit-suppressions-list-request.js";
import {
  auditSuppressionsUpdateRequestInternalSchema,
  type AuditSuppressionsUpdateRequest,
} from "../models/audit-suppressions-update-request.js";
import { auditTaskTypeSchema, type AuditTaskType } from "../models/audit-task-type.js";
import { auditTasksRequestSchema, type AuditTasksRequest } from "../models/audit-tasks-request.js";
import {
  createScheduledAuditResponseSchema,
  type CreateScheduledAuditResponse,
} from "../models/create-scheduled-audit-response.js";
import {
  describeAccountAuditConfigurationResponseInternalSchema,
  type DescribeAccountAuditConfigurationResponse,
} from "../models/describe-account-audit-configuration-response.js";
import {
  describeAuditFindingResponseInternalSchema,
  type DescribeAuditFindingResponse,
} from "../models/describe-audit-finding-response.js";
import {
  describeAuditMitigationActionsTaskResponseInternalSchema,
  type DescribeAuditMitigationActionsTaskResponse,
} from "../models/describe-audit-mitigation-actions-task-response.js";
import {
  describeAuditSuppressionResponseInternalSchema,
  type DescribeAuditSuppressionResponse,
} from "../models/describe-audit-suppression-response.js";
import {
  describeAuditTaskResponseInternalSchema,
  type DescribeAuditTaskResponse,
} from "../models/describe-audit-task-response.js";
import {
  describeScheduledAuditResponseInternalSchema,
  type DescribeScheduledAuditResponse,
} from "../models/describe-scheduled-audit-response.js";
import {
  listAuditFindingsResponseInternalSchema,
  type ListAuditFindingsResponse,
} from "../models/list-audit-findings-response.js";
import {
  listAuditMitigationActionsExecutionsResponseInternalSchema,
  type ListAuditMitigationActionsExecutionsResponse,
} from "../models/list-audit-mitigation-actions-executions-response.js";
import {
  listAuditMitigationActionsTasksResponseInternalSchema,
  type ListAuditMitigationActionsTasksResponse,
} from "../models/list-audit-mitigation-actions-tasks-response.js";
import {
  listAuditSuppressionsResponseInternalSchema,
  type ListAuditSuppressionsResponse,
} from "../models/list-audit-suppressions-response.js";
import {
  listAuditTasksResponseInternalSchema,
  type ListAuditTasksResponse,
} from "../models/list-audit-tasks-response.js";
import {
  listRelatedResourcesForAuditFindingResponseInternalSchema,
  type ListRelatedResourcesForAuditFindingResponse,
} from "../models/list-related-resources-for-audit-finding-response.js";
import {
  listScheduledAuditsResponseInternalSchema,
  type ListScheduledAuditsResponse,
} from "../models/list-scheduled-audits-response.js";
import {
  startAuditMitigationActionsTaskResponseInternalSchema,
  type StartAuditMitigationActionsTaskResponse,
} from "../models/start-audit-mitigation-actions-task-response.js";
import {
  startOnDemandAuditTaskResponseInternalSchema,
  type StartOnDemandAuditTaskResponse,
} from "../models/start-on-demand-audit-task-response.js";
import {
  updateScheduledAuditResponseSchema,
  type UpdateScheduledAuditResponse,
} from "../models/update-scheduled-audit-response.js";
import type { Servers } from "../servers.js";

export class Audit {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Cancel Audit Mitigation Actions Task
   *
   * @remarks
   * Cancels a mitigation action task that is in progress. If the task is not in progress, an
   * InvalidRequestException occurs.
   *
   * Requires permission to access the CancelAuditMitigationActionsTask action.
   *
   * @returns Success
   *
   * @throws {@link Audit.CancelAuditMitigationActionsTaskError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelAuditMitigationActionsTask(
    request: Audit.CancelAuditMitigationActionsTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.CancelAuditMitigationActionsTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/audit/mitigationactions/tasks/{taskId}/cancel"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.CancelAuditMitigationActionsTaskError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Cancel Audit Task
   *
   * @remarks
   * Cancels an audit that is in progress. The audit can be either scheduled or on demand. If the
   * audit isn't in progress, an "InvalidRequestException" occurs.
   *
   * Requires permission to access the CancelAuditTask action.
   *
   * @returns Success
   *
   * @throws {@link Audit.CancelAuditTaskError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelAuditTask(
    request: Audit.CancelAuditTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.CancelAuditTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/audit/tasks/{taskId}/cancel"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.CancelAuditTaskError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Create Audit Suppression
   *
   * @remarks
   * Creates a Device Defender audit suppression.
   *
   * Requires permission to access the CreateAuditSuppression action.
   *
   * @returns Success
   *
   * @throws {@link Audit.CreateAuditSuppressionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAuditSuppression(
    request: Audit.CreateAuditSuppressionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.CreateAuditSuppressionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/suppressions/create"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: auditSuppressionsCreateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.CreateAuditSuppressionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Create Scheduled Audit
   *
   * @remarks
   * Creates a scheduled audit that is run at a specified time interval.
   *
   * Requires permission to access the CreateScheduledAudit action.
   *
   * @returns Success
   *
   * @throws {@link Audit.CreateScheduledAuditError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createScheduledAudit(
    request: Audit.CreateScheduledAuditRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateScheduledAuditResponse, Audit.CreateScheduledAuditError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/scheduledaudits/{scheduledAuditName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "scheduledAuditName", value: request.scheduledAuditName, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: auditScheduledauditsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createScheduledAuditResponseSchema },
        errorFactory: Audit.CreateScheduledAuditError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Account Audit Configuration
   *
   * @remarks
   * Restores the default settings for Device Defender audits for this account. Any configuration
   * data you entered is deleted and all audit checks are reset to disabled.
   *
   * Requires permission to access the DeleteAccountAuditConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DeleteAccountAuditConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAccountAuditConfiguration(
    request: Audit.DeleteAccountAuditConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.DeleteAccountAuditConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/audit/configuration"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          {
            name: "deleteScheduledAudits",
            value: request.deleteScheduledAudits,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.DeleteAccountAuditConfigurationError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Audit Suppression
   *
   * @remarks
   * Deletes a Device Defender audit suppression.
   *
   * Requires permission to access the DeleteAuditSuppression action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DeleteAuditSuppressionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAuditSuppression(
    request: Audit.DeleteAuditSuppressionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.DeleteAuditSuppressionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/suppressions/delete"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: auditSuppressionsDeleteRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.DeleteAuditSuppressionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Delete Scheduled Audit
   *
   * @remarks
   * Deletes a scheduled audit.
   *
   * Requires permission to access the DeleteScheduledAudit action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DeleteScheduledAuditError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteScheduledAudit(
    request: Audit.DeleteScheduledAuditRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.DeleteScheduledAuditError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/audit/scheduledaudits/{scheduledAuditName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "scheduledAuditName", value: request.scheduledAuditName, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.DeleteScheduledAuditError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Account Audit Configuration
   *
   * @remarks
   * Gets information about the Device Defender audit settings for this account. Settings include
   * how audit notifications are sent and which audit checks are enabled or disabled.
   *
   * Requires permission to access the DescribeAccountAuditConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DescribeAccountAuditConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAccountAuditConfiguration(
    request: Audit.DescribeAccountAuditConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeAccountAuditConfigurationResponse, Audit.DescribeAccountAuditConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/configuration"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAccountAuditConfigurationResponseInternalSchema },
        errorFactory: Audit.DescribeAccountAuditConfigurationError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Audit Finding
   *
   * @remarks
   * Gets information about a single audit finding. Properties include the reason for noncompliance,
   * the severity of the issue, and the start time when the audit that returned the finding.
   *
   * Requires permission to access the DescribeAuditFinding action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DescribeAuditFindingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAuditFinding(
    request: Audit.DescribeAuditFindingRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAuditFindingResponse, Audit.DescribeAuditFindingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/findings/{findingId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "findingId", value: request.findingId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAuditFindingResponseInternalSchema },
        errorFactory: Audit.DescribeAuditFindingError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Audit Mitigation Actions Task
   *
   * @remarks
   * Gets information about an audit mitigation task that is used to apply mitigation actions to a
   * set of audit findings. Properties include the actions being applied, the audit checks to which
   * they're being applied, the task status, and aggregated task statistics.
   *
   * @returns Success
   *
   * @throws {@link Audit.DescribeAuditMitigationActionsTaskError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAuditMitigationActionsTask(
    request: Audit.DescribeAuditMitigationActionsTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAuditMitigationActionsTaskResponse, Audit.DescribeAuditMitigationActionsTaskError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/mitigationactions/tasks/{taskId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAuditMitigationActionsTaskResponseInternalSchema },
        errorFactory: Audit.DescribeAuditMitigationActionsTaskError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Audit Suppression
   *
   * @remarks
   * Gets information about a Device Defender audit suppression.
   *
   * @returns Success
   *
   * @throws {@link Audit.DescribeAuditSuppressionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAuditSuppression(
    request: Audit.DescribeAuditSuppressionRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAuditSuppressionResponse, Audit.DescribeAuditSuppressionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/suppressions/describe"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: auditSuppressionsDescribeRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: describeAuditSuppressionResponseInternalSchema },
        errorFactory: Audit.DescribeAuditSuppressionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Audit Task
   *
   * @remarks
   * Gets information about a Device Defender audit.
   *
   * Requires permission to access the DescribeAuditTask action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DescribeAuditTaskError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAuditTask(
    request: Audit.DescribeAuditTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAuditTaskResponse, Audit.DescribeAuditTaskError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/tasks/{taskId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAuditTaskResponseInternalSchema },
        errorFactory: Audit.DescribeAuditTaskError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Describe Scheduled Audit
   *
   * @remarks
   * Gets information about a scheduled audit.
   *
   * Requires permission to access the DescribeScheduledAudit action.
   *
   * @returns Success
   *
   * @throws {@link Audit.DescribeScheduledAuditError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeScheduledAudit(
    request: Audit.DescribeScheduledAuditRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeScheduledAuditResponse, Audit.DescribeScheduledAuditError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/scheduledaudits/{scheduledAuditName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "scheduledAuditName", value: request.scheduledAuditName, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeScheduledAuditResponseInternalSchema },
        errorFactory: Audit.DescribeScheduledAuditError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Audit Findings
   *
   * @remarks
   * Lists the findings (results) of a Device Defender audit or of the audits performed during a
   * specified time period. (Findings are retained for 90 days.)
   *
   * Requires permission to access the ListAuditFindings action.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListAuditFindingsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAuditFindings(
    request: Audit.ListAuditFindingsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAuditFindingsResponse, Audit.ListAuditFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/findings"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: auditFindingsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: listAuditFindingsResponseInternalSchema },
        errorFactory: Audit.ListAuditFindingsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Audit Mitigation Actions Executions
   *
   * @remarks
   * Gets the status of audit mitigation action tasks that were executed.
   *
   * Requires permission to access the ListAuditMitigationActionsExecutions action.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListAuditMitigationActionsExecutionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAuditMitigationActionsExecutions(
    request: Audit.ListAuditMitigationActionsExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListAuditMitigationActionsExecutionsResponse,
    Audit.ListAuditMitigationActionsExecutionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/mitigationactions/executions#taskId&findingId"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "taskId", value: request.taskId, schema: s.string() },
          { name: "findingId", value: request.findingId, schema: s.string() },
          {
            name: "actionStatus",
            value: request.actionStatus,
            schema: s.optional(s.lazy(() => auditMitigationActionsExecutionStatusSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAuditMitigationActionsExecutionsResponseInternalSchema },
        errorFactory: Audit.ListAuditMitigationActionsExecutionsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Audit Mitigation Actions Tasks
   *
   * @remarks
   * Gets a list of audit mitigation action tasks that match the specified filters.
   *
   * Requires permission to access the ListAuditMitigationActionsTasks action.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListAuditMitigationActionsTasksError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAuditMitigationActionsTasks(
    request: Audit.ListAuditMitigationActionsTasksRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAuditMitigationActionsTasksResponse, Audit.ListAuditMitigationActionsTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/mitigationactions/tasks#startTime&endTime"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "startTime", value: request.startTime, schema: s.dateTime() },
          { name: "endTime", value: request.endTime, schema: s.dateTime() },
          { name: "auditTaskId", value: request.auditTaskId, schema: s.optional(s.string()) },
          { name: "findingId", value: request.findingId, schema: s.optional(s.string()) },
          {
            name: "taskStatus",
            value: request.taskStatus,
            schema: s.optional(s.lazy(() => auditMitigationActionsTaskStatusSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAuditMitigationActionsTasksResponseInternalSchema },
        errorFactory: Audit.ListAuditMitigationActionsTasksError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Audit Suppressions
   *
   * @remarks
   * Lists your Device Defender audit listings.
   *
   * Requires permission to access the ListAuditSuppressions action.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListAuditSuppressionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAuditSuppressions(
    request: Audit.ListAuditSuppressionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAuditSuppressionsResponse, Audit.ListAuditSuppressionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/suppressions/list"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: auditSuppressionsListRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: listAuditSuppressionsResponseInternalSchema },
        errorFactory: Audit.ListAuditSuppressionsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Audit Tasks
   *
   * @remarks
   * Lists the Device Defender audits that have been performed during a given time period.
   *
   * Requires permission to access the ListAuditTasks action.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListAuditTasksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAuditTasks(
    request: Audit.ListAuditTasksRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAuditTasksResponse, Audit.ListAuditTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/tasks#startTime&endTime"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "startTime", value: request.startTime, schema: s.dateTime() },
          { name: "endTime", value: request.endTime, schema: s.dateTime() },
          {
            name: "taskType",
            value: request.taskType,
            schema: s.optional(s.lazy(() => auditTaskTypeSchema)),
          },
          {
            name: "taskStatus",
            value: request.taskStatus,
            schema: s.optional(s.lazy(() => auditMitigationActionsTaskStatusSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAuditTasksResponseInternalSchema },
        errorFactory: Audit.ListAuditTasksError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Related Resources for Audit Finding
   *
   * @remarks
   * The related resources of an Audit finding. The following resources can be returned from calling
   * this API:
   *
   * DEVICE_CERTIFICATE
   *
   * CA_CERTIFICATE
   *
   * IOT_POLICY
   *
   * COGNITO_IDENTITY_POOL
   *
   * CLIENT_ID
   *
   * ACCOUNT_SETTINGS
   *
   * ROLE_ALIAS
   *
   * IAM_ROLE
   *
   * ISSUER_CERTIFICATE
   *
   * This API is similar to DescribeAuditFinding's RelatedResources but provides pagination and is
   * not limited to 10 resources. When calling DescribeAuditFinding for the intermediate CA revoked
   * for active device certificates check, RelatedResources will not be populated. You must use this
   * API, ListRelatedResourcesForAuditFinding, to list the certificates.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListRelatedResourcesForAuditFindingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRelatedResourcesForAuditFinding(
    request: Audit.ListRelatedResourcesForAuditFindingRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRelatedResourcesForAuditFindingResponse, Audit.ListRelatedResourcesForAuditFindingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/relatedResources#findingId"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "findingId", value: request.findingId, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRelatedResourcesForAuditFindingResponseInternalSchema },
        errorFactory: Audit.ListRelatedResourcesForAuditFindingError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender List Scheduled Audits
   *
   * @remarks
   * Lists all of your scheduled audits.
   *
   * Requires permission to access the ListScheduledAudits action.
   *
   * @returns Success
   *
   * @throws {@link Audit.ListScheduledAuditsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listScheduledAudits(
    request: Audit.ListScheduledAuditsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListScheduledAuditsResponse, Audit.ListScheduledAuditsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/audit/scheduledaudits"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listScheduledAuditsResponseInternalSchema },
        errorFactory: Audit.ListScheduledAuditsError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Start Audit Mitigation Actions Task
   *
   * @remarks
   * Starts a task that applies a set of mitigation actions to the specified target.
   *
   * Requires permission to access the StartAuditMitigationActionsTask action.
   *
   * @returns Success
   *
   * @throws {@link Audit.StartAuditMitigationActionsTaskError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startAuditMitigationActionsTask(
    request: Audit.StartAuditMitigationActionsTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<StartAuditMitigationActionsTaskResponse, Audit.StartAuditMitigationActionsTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/mitigationactions/tasks/{taskId}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: auditMitigationactionsTasksRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: startAuditMitigationActionsTaskResponseInternalSchema },
        errorFactory: Audit.StartAuditMitigationActionsTaskError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Start on Demand Audit Task
   *
   * @remarks
   * Starts an on-demand Device Defender audit.
   *
   * Requires permission to access the StartOnDemandAuditTask action.
   *
   * @returns Success
   *
   * @throws {@link Audit.StartOnDemandAuditTaskError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startOnDemandAuditTask(
    request: Audit.StartOnDemandAuditTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<StartOnDemandAuditTaskResponse, Audit.StartOnDemandAuditTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/audit/tasks"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: auditTasksRequestSchema },
      },
      {
        success: { kind: "json", schema: startOnDemandAuditTaskResponseInternalSchema },
        errorFactory: Audit.StartOnDemandAuditTaskError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Account Audit Configuration
   *
   * @remarks
   * Configures or reconfigures the Device Defender audit settings for this account. Settings
   * include how audit notifications are sent and which audit checks are enabled or disabled.
   *
   * Requires permission to access the UpdateAccountAuditConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link Audit.UpdateAccountAuditConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAccountAuditConfiguration(
    request: Audit.UpdateAccountAuditConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.UpdateAccountAuditConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/audit/configuration"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: auditConfigurationRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.UpdateAccountAuditConfigurationError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Audit Suppression
   *
   * @remarks
   * Updates a Device Defender audit suppression.
   *
   * @returns Success
   *
   * @throws {@link Audit.UpdateAuditSuppressionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAuditSuppression(
    request: Audit.UpdateAuditSuppressionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Audit.UpdateAuditSuppressionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/audit/suppressions/update"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: auditSuppressionsUpdateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Audit.UpdateAuditSuppressionError,
      },
      options,
    );
  }

  /**
   * Amazon IoT Device Defender Update Scheduled Audit
   *
   * @remarks
   * Updates a scheduled audit, including which checks are performed and how often the audit takes
   * place.
   *
   * Requires permission to access the UpdateScheduledAudit action.
   *
   * @returns Success
   *
   * @throws {@link Audit.UpdateScheduledAuditError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateScheduledAudit(
    request: Audit.UpdateScheduledAuditRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateScheduledAuditResponse, Audit.UpdateScheduledAuditError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/audit/scheduledaudits/{scheduledAuditName}"),
        auth: this.#auth.hmac,
        pathParams: [{ name: "scheduledAuditName", value: request.scheduledAuditName, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: auditScheduledauditsRequestUpdateScheduledAuditInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: updateScheduledAuditResponseSchema },
        errorFactory: Audit.UpdateScheduledAuditError,
      },
      options,
    );
  }
}

export namespace Audit {
  export type CancelAuditMitigationActionsTaskRequest = {
    /** The unique identifier for the task that you want to cancel. */
    taskId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const cancelAuditMitigationActionsTaskRequestSchema: Schema<CancelAuditMitigationActionsTaskRequest> =
    s.lazySchema(() =>
      s.object<CancelAuditMitigationActionsTaskRequest>({
        taskId: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class CancelAuditMitigationActionsTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelAuditMitigationActionsTaskError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CancelAuditTaskRequest = {
    /**
     * The ID of the audit you want to cancel. You can only cancel an audit that is "IN_PROGRESS".
     */
    taskId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const cancelAuditTaskRequestSchema: Schema<CancelAuditTaskRequest> = s.lazySchema(() =>
    s.object<CancelAuditTaskRequest>({
      taskId: s.string().check(s.minLength(1), s.maxLength(40), s.pattern("[a-zA-Z0-9\\-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class CancelAuditTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelAuditTaskError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateAuditSuppressionRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuditSuppressionsCreateRequest;
  };

  export class CreateAuditSuppressionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAuditSuppressionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateScheduledAuditRequest = {
    /** The name you want to give to the scheduled audit. (Max. 128 chars) */
    scheduledAuditName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuditScheduledauditsRequest;
  };

  export const createScheduledAuditRequestSchema: Schema<CreateScheduledAuditRequest> = s.lazySchema(() =>
    s.object<CreateScheduledAuditRequest>({
      scheduledAuditName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: auditScheduledauditsRequestSchema,
    }),
  );

  export class CreateScheduledAuditError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateScheduledAuditError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteAccountAuditConfigurationRequest = {
    /** If true, all scheduled audits are deleted. */
    deleteScheduledAudits?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export class DeleteAccountAuditConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccountAuditConfigurationError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteAuditSuppressionRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuditSuppressionsDeleteRequest;
  };

  export class DeleteAuditSuppressionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAuditSuppressionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteScheduledAuditRequest = {
    /** The name of the scheduled audit you want to delete. */
    scheduledAuditName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const deleteScheduledAuditRequestSchema: Schema<DeleteScheduledAuditRequest> = s.lazySchema(() =>
    s.object<DeleteScheduledAuditRequest>({
      scheduledAuditName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DeleteScheduledAuditError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteScheduledAuditError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeAccountAuditConfigurationRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export class DescribeAccountAuditConfigurationError extends ApiError {
    declare readonly payload: Declared<"error480", unknown> | Declared<"error481", unknown> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAccountAuditConfigurationError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeAuditFindingRequest = {
    /**
     * A unique identifier for a single audit finding. You can use this identifier to apply
     * mitigation actions to the finding.
     */
    findingId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeAuditFindingRequestSchema: Schema<DescribeAuditFindingRequest> = s.lazySchema(() =>
    s.object<DescribeAuditFindingRequest>({
      findingId: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeAuditFindingError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAuditFindingError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeAuditMitigationActionsTaskRequest = {
    /** The unique identifier for the audit mitigation task. */
    taskId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeAuditMitigationActionsTaskRequestSchema: Schema<DescribeAuditMitigationActionsTaskRequest> =
    s.lazySchema(() =>
      s.object<DescribeAuditMitigationActionsTaskRequest>({
        taskId: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class DescribeAuditMitigationActionsTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAuditMitigationActionsTaskError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeAuditSuppressionRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuditSuppressionsDescribeRequest;
  };

  export class DescribeAuditSuppressionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAuditSuppressionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeAuditTaskRequest = {
    /** The ID of the audit whose information you want to get. */
    taskId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeAuditTaskRequestSchema: Schema<DescribeAuditTaskRequest> = s.lazySchema(() =>
    s.object<DescribeAuditTaskRequest>({
      taskId: s.string().check(s.minLength(1), s.maxLength(40), s.pattern("[a-zA-Z0-9\\-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeAuditTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAuditTaskError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DescribeScheduledAuditRequest = {
    /** The name of the scheduled audit whose information you want to get. */
    scheduledAuditName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeScheduledAuditRequestSchema: Schema<DescribeScheduledAuditRequest> = s.lazySchema(() =>
    s.object<DescribeScheduledAuditRequest>({
      scheduledAuditName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeScheduledAuditError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeScheduledAuditError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListAuditFindingsRequest = {
    /** Pagination limit */
    maxResults?: string;
    /** Pagination token */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuditFindingsRequest;
  };

  export class ListAuditFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuditFindingsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListAuditMitigationActionsExecutionsRequest = {
    /**
     * Specify this filter to limit results to actions for a specific audit mitigation actions task.
     */
    taskId: string;
    /**
     * Specify this filter to limit results to those that were applied to a specific audit finding.
     */
    findingId: string;
    /** Specify this filter to limit results to those with a specific status. */
    actionStatus?: AuditMitigationActionsExecutionStatus;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listAuditMitigationActionsExecutionsRequestSchema: Schema<ListAuditMitigationActionsExecutionsRequest> =
    s.lazySchema(() =>
      s.object<ListAuditMitigationActionsExecutionsRequest>({
        taskId: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        findingId: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        actionStatus: s.optional(s.lazy(() => auditMitigationActionsExecutionStatusSchema)),
        maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
        nextToken: s.optional(s.string()),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class ListAuditMitigationActionsExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuditMitigationActionsExecutionsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListAuditMitigationActionsTasksRequest = {
    /**
     * Specify this filter to limit results to tasks that began on or after a specific date and
     * time.
     */
    startTime: Date;
    /**
     * Specify this filter to limit results to tasks that were completed or canceled on or before a
     * specific date and time.
     */
    endTime: Date;
    /**
     * Specify this filter to limit results to tasks that were applied to results for a specific
     * audit.
     */
    auditTaskId?: string;
    /**
     * Specify this filter to limit results to tasks that were applied to a specific audit finding.
     */
    findingId?: string;
    /** Specify this filter to limit results to tasks that are in a specific state. */
    taskStatus?: AuditMitigationActionsTaskStatus;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listAuditMitigationActionsTasksRequestSchema: Schema<ListAuditMitigationActionsTasksRequest> =
    s.lazySchema(() =>
      s.object<ListAuditMitigationActionsTasksRequest>({
        startTime: s.dateTime(),
        endTime: s.dateTime(),
        auditTaskId: s.optional(
          s.string().check(s.minLength(1), s.maxLength(40), s.pattern("[a-zA-Z0-9\\-]+")),
        ),
        findingId: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        ),
        taskStatus: s.optional(s.lazy(() => auditMitigationActionsTaskStatusSchema)),
        maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
        nextToken: s.optional(s.string()),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class ListAuditMitigationActionsTasksError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuditMitigationActionsTasksError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListAuditSuppressionsRequest = {
    /** Pagination limit */
    maxResults?: string;
    /** Pagination token */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuditSuppressionsListRequest;
  };

  export class ListAuditSuppressionsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuditSuppressionsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListAuditTasksRequest = {
    /**
     * The beginning of the time period. Audit information is retained for a limited time (90 days).
     * Requesting a start time prior to what is retained results in an "InvalidRequestException".
     */
    startTime: Date;
    /** The end of the time period. */
    endTime: Date;
    /**
     * A filter to limit the output to the specified type of audit: can be one of
     * "ON_DEMAND_AUDIT_TASK" or "SCHEDULED__AUDIT_TASK".
     */
    taskType?: AuditTaskType;
    /**
     * A filter to limit the output to audits with the specified completion status: can be one of
     * "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED".
     */
    taskStatus?: AuditMitigationActionsTaskStatus;
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listAuditTasksRequestSchema: Schema<ListAuditTasksRequest> = s.lazySchema(() =>
    s.object<ListAuditTasksRequest>({
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      taskType: s.optional(s.lazy(() => auditTaskTypeSchema)),
      taskStatus: s.optional(s.lazy(() => auditMitigationActionsTaskStatusSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListAuditTasksError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuditTasksError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListRelatedResourcesForAuditFindingRequest = {
    /** The finding Id. */
    findingId: string;
    /**
     * A token that can be used to retrieve the next set of results, or <code>null</code> if there
     * are no additional results.
     */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listRelatedResourcesForAuditFindingRequestSchema: Schema<ListRelatedResourcesForAuditFindingRequest> =
    s.lazySchema(() =>
      s.object<ListRelatedResourcesForAuditFindingRequest>({
        findingId: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        nextToken: s.optional(s.string()),
        maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class ListRelatedResourcesForAuditFindingError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRelatedResourcesForAuditFindingError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ListScheduledAuditsRequest = {
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return at one time. The default is 25. */
    maxResults?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listScheduledAuditsRequestSchema: Schema<ListScheduledAuditsRequest> = s.lazySchema(() =>
    s.object<ListScheduledAuditsRequest>({
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListScheduledAuditsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListScheduledAuditsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type StartAuditMitigationActionsTaskRequest = {
    /**
     * A unique identifier for the task. You can use this identifier to check the status of the task
     * or to cancel it.
     */
    taskId: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuditMitigationactionsTasksRequest;
  };

  export const startAuditMitigationActionsTaskRequestSchema: Schema<StartAuditMitigationActionsTaskRequest> =
    s.lazySchema(() =>
      s.object<StartAuditMitigationActionsTaskRequest>({
        taskId: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
        body: auditMitigationactionsTasksRequestSchema,
      }),
    );

  export class StartAuditMitigationActionsTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Declared<"error484", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartAuditMitigationActionsTaskError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
      { on: 484, kind: "error484", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type StartOnDemandAuditTaskRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuditTasksRequest;
  };

  export class StartOnDemandAuditTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartOnDemandAuditTaskError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateAccountAuditConfigurationRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuditConfigurationRequest;
  };

  export class UpdateAccountAuditConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAccountAuditConfigurationError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateAuditSuppressionRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuditSuppressionsUpdateRequest;
  };

  export class UpdateAuditSuppressionError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAuditSuppressionError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateScheduledAuditRequest = {
    /** The name of the scheduled audit. (Max. 128 chars) */
    scheduledAuditName: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: AuditScheduledauditsRequestUpdateScheduledAudit;
  };

  export const updateScheduledAuditRequestSchema: Schema<UpdateScheduledAuditRequest> = s.lazySchema(() =>
    s.object<UpdateScheduledAuditRequest>({
      scheduledAuditName: s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
      body: auditScheduledauditsRequestUpdateScheduledAuditSchema,
    }),
  );

  export class UpdateScheduledAuditError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateScheduledAuditError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
