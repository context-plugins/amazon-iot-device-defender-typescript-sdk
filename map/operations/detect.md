<!-- Generated file — do not edit; regenerated with the SDK. -->

# Detect — operations

Accessor: `client.detect` · Source: `src/resources/detect.ts` · 5 operations · Request and error types: namespace `Detect`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelDetectMitigationActionsTask

- **Signature**: `cancelDetectMitigationActionsTask(request: Detect.CancelDetectMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Detect.CancelDetectMitigationActionsTaskError>`
- **Wire**: `PUT /detect/mitigationactions/tasks/{taskId}/cancel`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Detect.CancelDetectMitigationActionsTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detect.CancelDetectMitigationActionsTaskRequest` (8):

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

### describeDetectMitigationActionsTask

- **Signature**: `describeDetectMitigationActionsTask(request: Detect.DescribeDetectMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise<DescribeDetectMitigationActionsTaskResponse, Detect.DescribeDetectMitigationActionsTaskError>`
- **Wire**: `GET /detect/mitigationactions/tasks/{taskId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDetectMitigationActionsTaskResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Detect.DescribeDetectMitigationActionsTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detect.DescribeDetectMitigationActionsTaskRequest` (8):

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
| `DescribeDetectMitigationActionsTaskResponse` | `describeDetectMitigationActionsTaskResponseSchema` | `src/models/describe-detect-mitigation-actions-task-response.ts` |

### listDetectMitigationActionsExecutions

- **Signature**: `listDetectMitigationActionsExecutions(request?: Detect.ListDetectMitigationActionsExecutionsRequest, options?: RequestOptions): ApiPromise<ListDetectMitigationActionsExecutionsResponse, Detect.ListDetectMitigationActionsExecutionsError>`
- **Wire**: `GET /detect/mitigationactions/executions`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDetectMitigationActionsExecutionsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Detect.ListDetectMitigationActionsExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detect.ListDetectMitigationActionsExecutionsRequest` (14):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `query` | — | `string` | no |
| `violationId` | `query` | — | `string` | no |
| `thingName` | `query` | — | `string` | no |
| `startTime` | `query` | — | `Date` (date-time) | no |
| `endTime` | `query` | — | `Date` (date-time) | no |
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
| `ListDetectMitigationActionsExecutionsResponse` | `listDetectMitigationActionsExecutionsResponseSchema` | `src/models/list-detect-mitigation-actions-executions-response.ts` |

### listDetectMitigationActionsTasks

- **Signature**: `listDetectMitigationActionsTasks(request: Detect.ListDetectMitigationActionsTasksRequest, options?: RequestOptions): ApiPromise<ListDetectMitigationActionsTasksResponse, Detect.ListDetectMitigationActionsTasksError>`
- **Wire**: `GET /detect/mitigationactions/tasks#startTime&endTime`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDetectMitigationActionsTasksResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Detect.ListDetectMitigationActionsTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detect.ListDetectMitigationActionsTasksRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `startTime` | `query` | — | `Date` (date-time) | yes |
| `endTime` | `query` | — | `Date` (date-time) | yes |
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
| `ListDetectMitigationActionsTasksResponse` | `listDetectMitigationActionsTasksResponseSchema` | `src/models/list-detect-mitigation-actions-tasks-response.ts` |

### startDetectMitigationActionsTask

- **Signature**: `startDetectMitigationActionsTask(request: Detect.StartDetectMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise<StartDetectMitigationActionsTaskResponse, Detect.StartDetectMitigationActionsTaskError>`
- **Wire**: `PUT /detect/mitigationactions/tasks/{taskId}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartDetectMitigationActionsTaskResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Detect.StartDetectMitigationActionsTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Detect.StartDetectMitigationActionsTaskRequest` (9):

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
| `body` | `body` | — | `DetectMitigationactionsTasksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectMitigationactionsTasksRequest` | `detectMitigationactionsTasksRequestSchema` | `src/models/detect-mitigationactions-tasks-request.ts` |
| `StartDetectMitigationActionsTaskResponse` | `startDetectMitigationActionsTaskResponseSchema` | `src/models/start-detect-mitigation-actions-task-response.ts` |

