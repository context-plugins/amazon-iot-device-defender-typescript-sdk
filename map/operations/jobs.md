<!-- Generated file — do not edit; regenerated with the SDK. -->

# Jobs — operations

Accessor: `client.jobs` · Source: `src/resources/jobs.ts` · 9 operations · Request and error types: namespace `Jobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateTargetsWithJob

- **Signature**: `associateTargetsWithJob(request: Jobs.AssociateTargetsWithJobRequest, options?: RequestOptions): ApiPromise<AssociateTargetsWithJobResponse, Jobs.AssociateTargetsWithJobError>`
- **Wire**: `POST /jobs/{jobId}/targets`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateTargetsWithJobResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Jobs.AssociateTargetsWithJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.AssociateTargetsWithJobRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | — | `string` | yes |
| `namespaceId` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `JobsTargetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobsTargetsRequest` | `jobsTargetsRequestSchema` | `src/models/jobs-targets-request.ts` |
| `AssociateTargetsWithJobResponse` | `associateTargetsWithJobResponseSchema` | `src/models/associate-targets-with-job-response.ts` |

### cancelJob

- **Signature**: `cancelJob(request: Jobs.CancelJobRequest, options?: RequestOptions): ApiPromise<CancelJobResponse, Jobs.CancelJobError>`
- **Wire**: `PUT /jobs/{jobId}/cancel`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelJobResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Jobs.CancelJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.CancelJobRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | — | `string` | yes |
| `force` | `query` | — | `boolean` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `JobsCancelRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobsCancelRequest` | `jobsCancelRequestSchema` | `src/models/jobs-cancel-request.ts` |
| `CancelJobResponse` | `cancelJobResponseSchema` | `src/models/cancel-job-response.ts` |

### createJob

- **Signature**: `createJob(request: Jobs.CreateJobRequest, options?: RequestOptions): ApiPromise<CreateJobResponse, Jobs.CreateJobError>`
- **Wire**: `PUT /jobs/{jobId}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateJobResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Jobs.CreateJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.CreateJobRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `JobsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobsRequest` | `jobsRequestSchema` | `src/models/jobs-request.ts` |
| `CreateJobResponse` | `createJobResponseSchema` | `src/models/create-job-response.ts` |

### deleteJob

- **Signature**: `deleteJob(request: Jobs.DeleteJobRequest, options?: RequestOptions): ApiPromise<undefined, Jobs.DeleteJobError>`
- **Wire**: `DELETE /jobs/{jobId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Jobs.DeleteJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.DeleteJobRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | — | `string` | yes |
| `force` | `query` | — | `boolean` | no |
| `namespaceId` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### describeJob

- **Signature**: `describeJob(request: Jobs.DescribeJobRequest, options?: RequestOptions): ApiPromise<DescribeJobResponse, Jobs.DescribeJobError>`
- **Wire**: `GET /jobs/{jobId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeJobResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Jobs.DescribeJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.DescribeJobRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeJobResponse` | `describeJobResponseSchema` | `src/models/describe-job-response.ts` |

### getJobDocument

- **Signature**: `getJobDocument(request: Jobs.GetJobDocumentRequest, options?: RequestOptions): ApiPromise<GetJobDocumentResponse, Jobs.GetJobDocumentError>`
- **Wire**: `GET /jobs/{jobId}/job-document`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetJobDocumentResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Jobs.GetJobDocumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.GetJobDocumentRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetJobDocumentResponse` | `getJobDocumentResponseSchema` | `src/models/get-job-document-response.ts` |

### listJobExecutionsForJob

- **Signature**: `listJobExecutionsForJob(request: Jobs.ListJobExecutionsForJobRequest, options?: RequestOptions): ApiPromise<ListJobExecutionsForJobResponse, Jobs.ListJobExecutionsForJobError>`
- **Wire**: `GET /jobs/{jobId}/things`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobExecutionsForJobResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Jobs.ListJobExecutionsForJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.ListJobExecutionsForJobRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | — | `string` | yes |
| `status` | `query` | — | `JobExecutionStatus` | no |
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
| `JobExecutionStatus` | `jobExecutionStatusSchema` | `src/models/job-execution-status.ts` |
| `ListJobExecutionsForJobResponse` | `listJobExecutionsForJobResponseSchema` | `src/models/list-job-executions-for-job-response.ts` |

### listJobs

- **Signature**: `listJobs(request?: Jobs.ListJobsRequest, options?: RequestOptions): ApiPromise<ListJobsResponse, Jobs.ListJobsError>`
- **Wire**: `GET /jobs`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Jobs.ListJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.ListJobsRequest` (14):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `status` | `query` | — | `JobStatus` | no |
| `targetSelection` | `query` | — | `TargetSelection` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `thingGroupName` | `query` | — | `string` | no |
| `thingGroupId` | `query` | — | `string` | no |
| `namespaceId` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobStatus` | `jobStatusSchema` | `src/models/job-status.ts` |
| `TargetSelection` | `targetSelectionSchema` | `src/models/target-selection.ts` |
| `ListJobsResponse` | `listJobsResponseSchema` | `src/models/list-jobs-response.ts` |

### updateJob

- **Signature**: `updateJob(request: Jobs.UpdateJobRequest, options?: RequestOptions): ApiPromise<undefined, Jobs.UpdateJobError>`
- **Wire**: `PATCH /jobs/{jobId}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Jobs.UpdateJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.UpdateJobRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | — | `string` | yes |
| `namespaceId` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `JobsRequestUpdateJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobsRequestUpdateJob` | `jobsRequestUpdateJobSchema` | `src/models/jobs-request-update-job.ts` |

