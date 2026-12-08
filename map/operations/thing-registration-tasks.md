<!-- Generated file — do not edit; regenerated with the SDK. -->

# ThingRegistrationTasks — operations

Accessor: `client.thingRegistrationTasks` · Source: `src/resources/thing-registration-tasks.ts` · 5 operations · Request and error types: namespace `ThingRegistrationTasks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeThingRegistrationTask

- **Signature**: `describeThingRegistrationTask(request: ThingRegistrationTasks.DescribeThingRegistrationTaskRequest, options?: RequestOptions): ApiPromise<DescribeThingRegistrationTaskResponse, ThingRegistrationTasks.DescribeThingRegistrationTaskError>`
- **Wire**: `GET /thing-registration-tasks/{taskId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeThingRegistrationTaskResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingRegistrationTasks.DescribeThingRegistrationTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingRegistrationTasks.DescribeThingRegistrationTaskRequest` (8):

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
| `DescribeThingRegistrationTaskResponse` | `describeThingRegistrationTaskResponseSchema` | `src/models/describe-thing-registration-task-response.ts` |

### listThingRegistrationTaskReports

- **Signature**: `listThingRegistrationTaskReports(request: ThingRegistrationTasks.ListThingRegistrationTaskReportsRequest, options?: RequestOptions): ApiPromise<ListThingRegistrationTaskReportsResponse, ThingRegistrationTasks.ListThingRegistrationTaskReportsError>`
- **Wire**: `GET /thing-registration-tasks/{taskId}/reports#reportType`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingRegistrationTaskReportsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingRegistrationTasks.ListThingRegistrationTaskReportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingRegistrationTasks.ListThingRegistrationTaskReportsRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | — | `string` | yes |
| `reportType` | `query` | — | `ReportType` | yes |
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
| `ReportType` | `reportTypeSchema` | `src/models/report-type.ts` |
| `ListThingRegistrationTaskReportsResponse` | `listThingRegistrationTaskReportsResponseSchema` | `src/models/list-thing-registration-task-reports-response.ts` |

### listThingRegistrationTasks

- **Signature**: `listThingRegistrationTasks(request?: ThingRegistrationTasks.ListThingRegistrationTasksRequest, options?: RequestOptions): ApiPromise<ListThingRegistrationTasksResponse, ThingRegistrationTasks.ListThingRegistrationTasksError>`
- **Wire**: `GET /thing-registration-tasks`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingRegistrationTasksResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingRegistrationTasks.ListThingRegistrationTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingRegistrationTasks.ListThingRegistrationTasksRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `status` | `query` | — | `StatusAwsIoTThingRegistrationTasksApi` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusAwsIoTThingRegistrationTasksApi` | `statusAwsIoTThingRegistrationTasksApiSchema` | `src/models/status-aws-io-tthing-registration-tasks-api.ts` |
| `ListThingRegistrationTasksResponse` | `listThingRegistrationTasksResponseSchema` | `src/models/list-thing-registration-tasks-response.ts` |

### startThingRegistrationTask

- **Signature**: `startThingRegistrationTask(request: ThingRegistrationTasks.StartThingRegistrationTaskRequest, options?: RequestOptions): ApiPromise<StartThingRegistrationTaskResponse, ThingRegistrationTasks.StartThingRegistrationTaskError>`
- **Wire**: `POST /thing-registration-tasks`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartThingRegistrationTaskResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingRegistrationTasks.StartThingRegistrationTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingRegistrationTasks.StartThingRegistrationTaskRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `ThingRegistrationTasksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingRegistrationTasksRequest` | `thingRegistrationTasksRequestSchema` | `src/models/thing-registration-tasks-request.ts` |
| `StartThingRegistrationTaskResponse` | `startThingRegistrationTaskResponseSchema` | `src/models/start-thing-registration-task-response.ts` |

### stopThingRegistrationTask

- **Signature**: `stopThingRegistrationTask(request: ThingRegistrationTasks.StopThingRegistrationTaskRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ThingRegistrationTasks.StopThingRegistrationTaskError>`
- **Wire**: `PUT /thing-registration-tasks/{taskId}/cancel`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingRegistrationTasks.StopThingRegistrationTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingRegistrationTasks.StopThingRegistrationTaskRequest` (8):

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

