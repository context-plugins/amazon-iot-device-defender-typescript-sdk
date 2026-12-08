<!-- Generated file — do not edit; regenerated with the SDK. -->

# Audit — operations

Accessor: `client.audit` · Source: `src/resources/audit.ts` · 25 operations · Request and error types: namespace `Audit`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelAuditMitigationActionsTask

- **Signature**: `cancelAuditMitigationActionsTask(request: Audit.CancelAuditMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.CancelAuditMitigationActionsTaskError>`
- **Wire**: `PUT /audit/mitigationactions/tasks/{taskId}/cancel`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.CancelAuditMitigationActionsTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.CancelAuditMitigationActionsTaskRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### cancelAuditTask

- **Signature**: `cancelAuditTask(request: Audit.CancelAuditTaskRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.CancelAuditTaskError>`
- **Wire**: `PUT /audit/tasks/{taskId}/cancel`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.CancelAuditTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.CancelAuditTaskRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### createAuditSuppression

- **Signature**: `createAuditSuppression(request: Audit.CreateAuditSuppressionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.CreateAuditSuppressionError>`
- **Wire**: `POST /audit/suppressions/create`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.CreateAuditSuppressionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.CreateAuditSuppressionRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuditSuppressionsCreateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditSuppressionsCreateRequest` | `auditSuppressionsCreateRequestSchema` | `src/models/audit-suppressions-create-request.ts` |

### createScheduledAudit

- **Signature**: `createScheduledAudit(request: Audit.CreateScheduledAuditRequest, options?: RequestOptions): ApiPromise<CreateScheduledAuditResponse, Audit.CreateScheduledAuditError>`
- **Wire**: `POST /audit/scheduledaudits/{scheduledAuditName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateScheduledAuditResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.CreateScheduledAuditError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.CreateScheduledAuditRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `scheduledAuditName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuditScheduledauditsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditScheduledauditsRequest` | `auditScheduledauditsRequestSchema` | `src/models/audit-scheduledaudits-request.ts` |
| `CreateScheduledAuditResponse` | `createScheduledAuditResponseSchema` | `src/models/create-scheduled-audit-response.ts` |

### deleteAccountAuditConfiguration

- **Signature**: `deleteAccountAuditConfiguration(request?: Audit.DeleteAccountAuditConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.DeleteAccountAuditConfigurationError>`
- **Wire**: `DELETE /audit/configuration`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.DeleteAccountAuditConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DeleteAccountAuditConfigurationRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `deleteScheduledAudits` | `query` | — | `boolean` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### deleteAuditSuppression

- **Signature**: `deleteAuditSuppression(request: Audit.DeleteAuditSuppressionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.DeleteAuditSuppressionError>`
- **Wire**: `POST /audit/suppressions/delete`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.DeleteAuditSuppressionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DeleteAuditSuppressionRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuditSuppressionsDeleteRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditSuppressionsDeleteRequest` | `auditSuppressionsDeleteRequestSchema` | `src/models/audit-suppressions-delete-request.ts` |

### deleteScheduledAudit

- **Signature**: `deleteScheduledAudit(request: Audit.DeleteScheduledAuditRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.DeleteScheduledAuditError>`
- **Wire**: `DELETE /audit/scheduledaudits/{scheduledAuditName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.DeleteScheduledAuditError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DeleteScheduledAuditRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `scheduledAuditName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### describeAccountAuditConfiguration

- **Signature**: `describeAccountAuditConfiguration(request?: Audit.DescribeAccountAuditConfigurationRequest, options?: RequestOptions): ApiPromise<DescribeAccountAuditConfigurationResponse, Audit.DescribeAccountAuditConfigurationError>`
- **Wire**: `GET /audit/configuration`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAccountAuditConfigurationResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.DescribeAccountAuditConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DescribeAccountAuditConfigurationRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAccountAuditConfigurationResponse` | `describeAccountAuditConfigurationResponseSchema` | `src/models/describe-account-audit-configuration-response.ts` |

### describeAuditFinding

- **Signature**: `describeAuditFinding(request: Audit.DescribeAuditFindingRequest, options?: RequestOptions): ApiPromise<DescribeAuditFindingResponse, Audit.DescribeAuditFindingError>`
- **Wire**: `GET /audit/findings/{findingId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAuditFindingResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.DescribeAuditFindingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DescribeAuditFindingRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `findingId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAuditFindingResponse` | `describeAuditFindingResponseSchema` | `src/models/describe-audit-finding-response.ts` |

### describeAuditMitigationActionsTask

- **Signature**: `describeAuditMitigationActionsTask(request: Audit.DescribeAuditMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise<DescribeAuditMitigationActionsTaskResponse, Audit.DescribeAuditMitigationActionsTaskError>`
- **Wire**: `GET /audit/mitigationactions/tasks/{taskId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAuditMitigationActionsTaskResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.DescribeAuditMitigationActionsTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DescribeAuditMitigationActionsTaskRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAuditMitigationActionsTaskResponse` | `describeAuditMitigationActionsTaskResponseSchema` | `src/models/describe-audit-mitigation-actions-task-response.ts` |

### describeAuditSuppression

- **Signature**: `describeAuditSuppression(request: Audit.DescribeAuditSuppressionRequest, options?: RequestOptions): ApiPromise<DescribeAuditSuppressionResponse, Audit.DescribeAuditSuppressionError>`
- **Wire**: `POST /audit/suppressions/describe`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeAuditSuppressionResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.DescribeAuditSuppressionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DescribeAuditSuppressionRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuditSuppressionsDescribeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditSuppressionsDescribeRequest` | `auditSuppressionsDescribeRequestSchema` | `src/models/audit-suppressions-describe-request.ts` |
| `DescribeAuditSuppressionResponse` | `describeAuditSuppressionResponseSchema` | `src/models/describe-audit-suppression-response.ts` |

### describeAuditTask

- **Signature**: `describeAuditTask(request: Audit.DescribeAuditTaskRequest, options?: RequestOptions): ApiPromise<DescribeAuditTaskResponse, Audit.DescribeAuditTaskError>`
- **Wire**: `GET /audit/tasks/{taskId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAuditTaskResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.DescribeAuditTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DescribeAuditTaskRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAuditTaskResponse` | `describeAuditTaskResponseSchema` | `src/models/describe-audit-task-response.ts` |

### describeScheduledAudit

- **Signature**: `describeScheduledAudit(request: Audit.DescribeScheduledAuditRequest, options?: RequestOptions): ApiPromise<DescribeScheduledAuditResponse, Audit.DescribeScheduledAuditError>`
- **Wire**: `GET /audit/scheduledaudits/{scheduledAuditName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeScheduledAuditResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.DescribeScheduledAuditError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.DescribeScheduledAuditRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `scheduledAuditName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeScheduledAuditResponse` | `describeScheduledAuditResponseSchema` | `src/models/describe-scheduled-audit-response.ts` |

### listAuditFindings

- **Signature**: `listAuditFindings(request: Audit.ListAuditFindingsRequest, options?: RequestOptions): ApiPromise<ListAuditFindingsResponse, Audit.ListAuditFindingsError>`
- **Wire**: `POST /audit/findings`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAuditFindingsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.ListAuditFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListAuditFindingsRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | — | `string` | no |
| `nextToken` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuditFindingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditFindingsRequest` | `auditFindingsRequestSchema` | `src/models/audit-findings-request.ts` |
| `ListAuditFindingsResponse` | `listAuditFindingsResponseSchema` | `src/models/list-audit-findings-response.ts` |

### listAuditMitigationActionsExecutions

- **Signature**: `listAuditMitigationActionsExecutions(request: Audit.ListAuditMitigationActionsExecutionsRequest, options?: RequestOptions): ApiPromise<ListAuditMitigationActionsExecutionsResponse, Audit.ListAuditMitigationActionsExecutionsError>`
- **Wire**: `GET /audit/mitigationactions/executions#taskId&findingId`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAuditMitigationActionsExecutionsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.ListAuditMitigationActionsExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListAuditMitigationActionsExecutionsRequest` (12):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `query` | — | `string` | yes |
| `findingId` | `query` | — | `string` | yes |
| `actionStatus` | `query` | — | `AuditMitigationActionsExecutionStatus` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditMitigationActionsExecutionStatus` | `auditMitigationActionsExecutionStatusSchema` | `src/models/audit-mitigation-actions-execution-status.ts` |
| `ListAuditMitigationActionsExecutionsResponse` | `listAuditMitigationActionsExecutionsResponseSchema` | `src/models/list-audit-mitigation-actions-executions-response.ts` |

### listAuditMitigationActionsTasks

- **Signature**: `listAuditMitigationActionsTasks(request: Audit.ListAuditMitigationActionsTasksRequest, options?: RequestOptions): ApiPromise<ListAuditMitigationActionsTasksResponse, Audit.ListAuditMitigationActionsTasksError>`
- **Wire**: `GET /audit/mitigationactions/tasks#startTime&endTime`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAuditMitigationActionsTasksResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.ListAuditMitigationActionsTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListAuditMitigationActionsTasksRequest` (14):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `startTime` | `query` | — | `Date` (date-time) | yes |
| `endTime` | `query` | — | `Date` (date-time) | yes |
| `auditTaskId` | `query` | — | `string` | no |
| `findingId` | `query` | — | `string` | no |
| `taskStatus` | `query` | — | `AuditMitigationActionsTaskStatus` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditMitigationActionsTaskStatus` | `auditMitigationActionsTaskStatusSchema` | `src/models/audit-mitigation-actions-task-status.ts` |
| `ListAuditMitigationActionsTasksResponse` | `listAuditMitigationActionsTasksResponseSchema` | `src/models/list-audit-mitigation-actions-tasks-response.ts` |

### listAuditSuppressions

- **Signature**: `listAuditSuppressions(request: Audit.ListAuditSuppressionsRequest, options?: RequestOptions): ApiPromise<ListAuditSuppressionsResponse, Audit.ListAuditSuppressionsError>`
- **Wire**: `POST /audit/suppressions/list`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAuditSuppressionsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.ListAuditSuppressionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListAuditSuppressionsRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | — | `string` | no |
| `nextToken` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuditSuppressionsListRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditSuppressionsListRequest` | `auditSuppressionsListRequestSchema` | `src/models/audit-suppressions-list-request.ts` |
| `ListAuditSuppressionsResponse` | `listAuditSuppressionsResponseSchema` | `src/models/list-audit-suppressions-response.ts` |

### listAuditTasks

- **Signature**: `listAuditTasks(request: Audit.ListAuditTasksRequest, options?: RequestOptions): ApiPromise<ListAuditTasksResponse, Audit.ListAuditTasksError>`
- **Wire**: `GET /audit/tasks#startTime&endTime`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAuditTasksResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.ListAuditTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListAuditTasksRequest` (13):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `startTime` | `query` | — | `Date` (date-time) | yes |
| `endTime` | `query` | — | `Date` (date-time) | yes |
| `taskType` | `query` | — | `AuditTaskType` | no |
| `taskStatus` | `query` | — | `AuditMitigationActionsTaskStatus` | no |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditTaskType` | `auditTaskTypeSchema` | `src/models/audit-task-type.ts` |
| `AuditMitigationActionsTaskStatus` | `auditMitigationActionsTaskStatusSchema` | `src/models/audit-mitigation-actions-task-status.ts` |
| `ListAuditTasksResponse` | `listAuditTasksResponseSchema` | `src/models/list-audit-tasks-response.ts` |

### listRelatedResourcesForAuditFinding

- **Signature**: `listRelatedResourcesForAuditFinding(request: Audit.ListRelatedResourcesForAuditFindingRequest, options?: RequestOptions): ApiPromise<ListRelatedResourcesForAuditFindingResponse, Audit.ListRelatedResourcesForAuditFindingError>`
- **Wire**: `GET /audit/relatedResources#findingId`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRelatedResourcesForAuditFindingResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.ListRelatedResourcesForAuditFindingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListRelatedResourcesForAuditFindingRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `findingId` | `query` | — | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRelatedResourcesForAuditFindingResponse` | `listRelatedResourcesForAuditFindingResponseSchema` | `src/models/list-related-resources-for-audit-finding-response.ts` |

### listScheduledAudits

- **Signature**: `listScheduledAudits(request?: Audit.ListScheduledAuditsRequest, options?: RequestOptions): ApiPromise<ListScheduledAuditsResponse, Audit.ListScheduledAuditsError>`
- **Wire**: `GET /audit/scheduledaudits`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListScheduledAuditsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.ListScheduledAuditsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.ListScheduledAuditsRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListScheduledAuditsResponse` | `listScheduledAuditsResponseSchema` | `src/models/list-scheduled-audits-response.ts` |

### startAuditMitigationActionsTask

- **Signature**: `startAuditMitigationActionsTask(request: Audit.StartAuditMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise<StartAuditMitigationActionsTaskResponse, Audit.StartAuditMitigationActionsTaskError>`
- **Wire**: `POST /audit/mitigationactions/tasks/{taskId}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartAuditMitigationActionsTaskResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.StartAuditMitigationActionsTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.StartAuditMitigationActionsTaskRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuditMitigationactionsTasksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditMitigationactionsTasksRequest` | `auditMitigationactionsTasksRequestSchema` | `src/models/audit-mitigationactions-tasks-request.ts` |
| `StartAuditMitigationActionsTaskResponse` | `startAuditMitigationActionsTaskResponseSchema` | `src/models/start-audit-mitigation-actions-task-response.ts` |

### startOnDemandAuditTask

- **Signature**: `startOnDemandAuditTask(request: Audit.StartOnDemandAuditTaskRequest, options?: RequestOptions): ApiPromise<StartOnDemandAuditTaskResponse, Audit.StartOnDemandAuditTaskError>`
- **Wire**: `POST /audit/tasks`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartOnDemandAuditTaskResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.StartOnDemandAuditTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.StartOnDemandAuditTaskRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuditTasksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditTasksRequest` | `auditTasksRequestSchema` | `src/models/audit-tasks-request.ts` |
| `StartOnDemandAuditTaskResponse` | `startOnDemandAuditTaskResponseSchema` | `src/models/start-on-demand-audit-task-response.ts` |

### updateAccountAuditConfiguration

- **Signature**: `updateAccountAuditConfiguration(request: Audit.UpdateAccountAuditConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.UpdateAccountAuditConfigurationError>`
- **Wire**: `PATCH /audit/configuration`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.UpdateAccountAuditConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.UpdateAccountAuditConfigurationRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuditConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditConfigurationRequest` | `auditConfigurationRequestSchema` | `src/models/audit-configuration-request.ts` |

### updateAuditSuppression

- **Signature**: `updateAuditSuppression(request: Audit.UpdateAuditSuppressionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Audit.UpdateAuditSuppressionError>`
- **Wire**: `PATCH /audit/suppressions/update`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.UpdateAuditSuppressionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.UpdateAuditSuppressionRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuditSuppressionsUpdateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditSuppressionsUpdateRequest` | `auditSuppressionsUpdateRequestSchema` | `src/models/audit-suppressions-update-request.ts` |

### updateScheduledAudit

- **Signature**: `updateScheduledAudit(request: Audit.UpdateScheduledAuditRequest, options?: RequestOptions): ApiPromise<UpdateScheduledAuditResponse, Audit.UpdateScheduledAuditError>`
- **Wire**: `PATCH /audit/scheduledaudits/{scheduledAuditName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateScheduledAuditResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Audit.UpdateScheduledAuditError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Audit.UpdateScheduledAuditRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `scheduledAuditName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuditScheduledauditsRequestUpdateScheduledAudit` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuditScheduledauditsRequestUpdateScheduledAudit` | `auditScheduledauditsRequestUpdateScheduledAuditSchema` | `src/models/audit-scheduledaudits-request-update-scheduled-audit.ts` |
| `UpdateScheduledAuditResponse` | `updateScheduledAuditResponseSchema` | `src/models/update-scheduled-audit-response.ts` |

