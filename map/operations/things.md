<!-- Generated file — do not edit; regenerated with the SDK. -->

# Things — operations

Accessor: `client.things` · Source: `src/resources/things.ts` · 14 operations · Request and error types: namespace `Things`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachThingPrincipal

- **Signature**: `attachThingPrincipal(request: Things.AttachThingPrincipalRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Things.AttachThingPrincipalError>`
- **Wire**: `PUT /things/{thingName}/principals#x-amzn-principal`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.AttachThingPrincipalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.AttachThingPrincipalRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | — | `string` | yes |
| `xAmznPrincipal` | `header` | `x-amzn-principal` | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### cancelJobExecution

- **Signature**: `cancelJobExecution(request: Things.CancelJobExecutionRequest, options?: RequestOptions): ApiPromise<undefined, Things.CancelJobExecutionError>`
- **Wire**: `PUT /things/{thingName}/jobs/{jobId}/cancel`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.CancelJobExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.CancelJobExecutionRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | — | `string` | yes |
| `thingName` | `path` | — | `string` | yes |
| `force` | `query` | — | `boolean` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `ThingsJobsCancelRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingsJobsCancelRequest` | `thingsJobsCancelRequestSchema` | `src/models/things-jobs-cancel-request.ts` |

### createThing

- **Signature**: `createThing(request: Things.CreateThingRequest, options?: RequestOptions): ApiPromise<CreateThingResponse, Things.CreateThingError>`
- **Wire**: `POST /things/{thingName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateThingResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.CreateThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.CreateThingRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `ThingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingsRequest` | `thingsRequestSchema` | `src/models/things-request.ts` |
| `CreateThingResponse` | `createThingResponseSchema` | `src/models/create-thing-response.ts` |

### deleteJobExecution

- **Signature**: `deleteJobExecution(request: Things.DeleteJobExecutionRequest, options?: RequestOptions): ApiPromise<undefined, Things.DeleteJobExecutionError>`
- **Wire**: `DELETE /things/{thingName}/jobs/{jobId}/executionNumber/{executionNumber}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.DeleteJobExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.DeleteJobExecutionRequest` (12):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | — | `string` | yes |
| `thingName` | `path` | — | `string` | yes |
| `executionNumber` | `path` | — | `number` | yes |
| `force` | `query` | — | `boolean` | no |
| `namespaceId` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### deleteThing

- **Signature**: `deleteThing(request: Things.DeleteThingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Things.DeleteThingError>`
- **Wire**: `DELETE /things/{thingName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.DeleteThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.DeleteThingRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | — | `string` | yes |
| `expectedVersion` | `query` | — | `number` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### describeJobExecution

- **Signature**: `describeJobExecution(request: Things.DescribeJobExecutionRequest, options?: RequestOptions): ApiPromise<DescribeJobExecutionResponse, Things.DescribeJobExecutionError>`
- **Wire**: `GET /things/{thingName}/jobs/{jobId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeJobExecutionResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.DescribeJobExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.DescribeJobExecutionRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | — | `string` | yes |
| `thingName` | `path` | — | `string` | yes |
| `executionNumber` | `query` | — | `number` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeJobExecutionResponse` | `describeJobExecutionResponseSchema` | `src/models/describe-job-execution-response.ts` |

### describeThing

- **Signature**: `describeThing(request: Things.DescribeThingRequest, options?: RequestOptions): ApiPromise<DescribeThingResponse, Things.DescribeThingError>`
- **Wire**: `GET /things/{thingName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeThingResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.DescribeThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.DescribeThingRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeThingResponse` | `describeThingResponseSchema` | `src/models/describe-thing-response.ts` |

### detachThingPrincipal

- **Signature**: `detachThingPrincipal(request: Things.DetachThingPrincipalRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Things.DetachThingPrincipalError>`
- **Wire**: `DELETE /things/{thingName}/principals#x-amzn-principal`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.DetachThingPrincipalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.DetachThingPrincipalRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | — | `string` | yes |
| `xAmznPrincipal` | `header` | `x-amzn-principal` | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### listJobExecutionsForThing

- **Signature**: `listJobExecutionsForThing(request: Things.ListJobExecutionsForThingRequest, options?: RequestOptions): ApiPromise<ListJobExecutionsForThingResponse, Things.ListJobExecutionsForThingError>`
- **Wire**: `GET /things/{thingName}/jobs`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobExecutionsForThingResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.ListJobExecutionsForThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.ListJobExecutionsForThingRequest` (13):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | — | `string` | yes |
| `status` | `query` | — | `JobExecutionStatus` | no |
| `namespaceId` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `jobId` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobExecutionStatus` | `jobExecutionStatusSchema` | `src/models/job-execution-status.ts` |
| `ListJobExecutionsForThingResponse` | `listJobExecutionsForThingResponseSchema` | `src/models/list-job-executions-for-thing-response.ts` |

### listThingGroupsForThing

- **Signature**: `listThingGroupsForThing(request: Things.ListThingGroupsForThingRequest, options?: RequestOptions): ApiPromise<ListThingGroupsForThingResponse, Things.ListThingGroupsForThingError>`
- **Wire**: `GET /things/{thingName}/thing-groups`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingGroupsForThingResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.ListThingGroupsForThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.ListThingGroupsForThingRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | — | `string` | yes |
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
| `ListThingGroupsForThingResponse` | `listThingGroupsForThingResponseSchema` | `src/models/list-thing-groups-for-thing-response.ts` |

### listThingPrincipals

- **Signature**: `listThingPrincipals(request: Things.ListThingPrincipalsRequest, options?: RequestOptions): ApiPromise<ListThingPrincipalsResponse, Things.ListThingPrincipalsError>`
- **Wire**: `GET /things/{thingName}/principals`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingPrincipalsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.ListThingPrincipalsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.ListThingPrincipalsRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | — | `string` | yes |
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
| `ListThingPrincipalsResponse` | `listThingPrincipalsResponseSchema` | `src/models/list-thing-principals-response.ts` |

### listThings

- **Signature**: `listThings(request?: Things.ListThingsRequest, options?: RequestOptions): ApiPromise<ListThingsResponse, Things.ListThingsError>`
- **Wire**: `GET /things`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.ListThingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.ListThingsRequest` (13):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `attributeName` | `query` | — | `string` | no |
| `attributeValue` | `query` | — | `string` | no |
| `thingTypeName` | `query` | — | `string` | no |
| `usePrefixAttributeValue` | `query` | — | `boolean` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThingsResponse` | `listThingsResponseSchema` | `src/models/list-things-response.ts` |

### registerThing

- **Signature**: `registerThing(request: Things.RegisterThingRequest, options?: RequestOptions): ApiPromise<RegisterThingResponse, Things.RegisterThingError>`
- **Wire**: `POST /things`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterThingResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.RegisterThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.RegisterThingRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `ThingsRequestRegisterThing` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingsRequestRegisterThing` | `thingsRequestRegisterThingSchema` | `src/models/things-request-register-thing.ts` |
| `RegisterThingResponse` | `registerThingResponseSchema` | `src/models/register-thing-response.ts` |

### updateThing

- **Signature**: `updateThing(request: Things.UpdateThingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Things.UpdateThingError>`
- **Wire**: `PATCH /things/{thingName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Things.UpdateThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Things.UpdateThingRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `ThingsRequestUpdateThing` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingsRequestUpdateThing` | `thingsRequestUpdateThingSchema` | `src/models/things-request-update-thing.ts` |

