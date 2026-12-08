<!-- Generated file — do not edit; regenerated with the SDK. -->

# OtaUpdates — operations

Accessor: `client.otaUpdates` · Source: `src/resources/ota-updates.ts` · 4 operations · Request and error types: namespace `OtaUpdates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createOtaUpdate

- **Signature**: `createOtaUpdate(request: OtaUpdates.CreateOtaUpdateRequest, options?: RequestOptions): ApiPromise<CreateOtaUpdateResponse, OtaUpdates.CreateOtaUpdateError>`
- **Wire**: `POST /otaUpdates/{otaUpdateId}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateOtaUpdateResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `OtaUpdates.CreateOtaUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"error487"` [487] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OtaUpdates.CreateOtaUpdateRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `otaUpdateId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `OtaUpdatesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `OtaUpdatesRequest` | `otaUpdatesRequestSchema` | `src/models/ota-updates-request.ts` |
| `CreateOtaUpdateResponse` | `createOtaUpdateResponseSchema` | `src/models/create-ota-update-response.ts` |

### deleteOtaUpdate

- **Signature**: `deleteOtaUpdate(request: OtaUpdates.DeleteOtaUpdateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OtaUpdates.DeleteOtaUpdateError>`
- **Wire**: `DELETE /otaUpdates/{otaUpdateId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `OtaUpdates.DeleteOtaUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OtaUpdates.DeleteOtaUpdateRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `otaUpdateId` | `path` | — | `string` | yes |
| `deleteStream` | `query` | — | `boolean` | no |
| `forceDeleteAwsJob` | `query` | `forceDeleteAWSJob` | `boolean` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### getOtaUpdate

- **Signature**: `getOtaUpdate(request: OtaUpdates.GetOtaUpdateRequest, options?: RequestOptions): ApiPromise<GetOtaUpdateResponse, OtaUpdates.GetOtaUpdateError>`
- **Wire**: `GET /otaUpdates/{otaUpdateId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOtaUpdateResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `OtaUpdates.GetOtaUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OtaUpdates.GetOtaUpdateRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `otaUpdateId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOtaUpdateResponse` | `getOtaUpdateResponseSchema` | `src/models/get-ota-update-response.ts` |

### listOtaUpdates

- **Signature**: `listOtaUpdates(request?: OtaUpdates.ListOtaUpdatesRequest, options?: RequestOptions): ApiPromise<ListOtaUpdatesResponse, OtaUpdates.ListOtaUpdatesError>`
- **Wire**: `GET /otaUpdates`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListOtaUpdatesResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `OtaUpdates.ListOtaUpdatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OtaUpdates.ListOtaUpdatesRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `otaUpdateStatus` | `query` | — | `OtaUpdateStatus` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OtaUpdateStatus` | `otaUpdateStatusSchema` | `src/models/ota-update-status.ts` |
| `ListOtaUpdatesResponse` | `listOtaUpdatesResponseSchema` | `src/models/list-ota-updates-response.ts` |

