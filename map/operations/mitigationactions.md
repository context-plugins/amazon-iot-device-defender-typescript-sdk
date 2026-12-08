<!-- Generated file — do not edit; regenerated with the SDK. -->

# Mitigationactions — operations

Accessor: `client.mitigationactions` · Source: `src/resources/mitigationactions.ts` · 5 operations · Request and error types: namespace `Mitigationactions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMitigationAction

- **Signature**: `createMitigationAction(request: Mitigationactions.CreateMitigationActionRequest, options?: RequestOptions): ApiPromise<CreateMitigationActionResponse, Mitigationactions.CreateMitigationActionError>`
- **Wire**: `POST /mitigationactions/actions/{actionName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMitigationActionResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Mitigationactions.CreateMitigationActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mitigationactions.CreateMitigationActionRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `actionName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `MitigationactionsActionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MitigationactionsActionsRequest` | `mitigationactionsActionsRequestSchema` | `src/models/mitigationactions-actions-request.ts` |
| `CreateMitigationActionResponse` | `createMitigationActionResponseSchema` | `src/models/create-mitigation-action-response.ts` |

### deleteMitigationAction

- **Signature**: `deleteMitigationAction(request: Mitigationactions.DeleteMitigationActionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Mitigationactions.DeleteMitigationActionError>`
- **Wire**: `DELETE /mitigationactions/actions/{actionName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Mitigationactions.DeleteMitigationActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mitigationactions.DeleteMitigationActionRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `actionName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### describeMitigationAction

- **Signature**: `describeMitigationAction(request: Mitigationactions.DescribeMitigationActionRequest, options?: RequestOptions): ApiPromise<DescribeMitigationActionResponse, Mitigationactions.DescribeMitigationActionError>`
- **Wire**: `GET /mitigationactions/actions/{actionName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeMitigationActionResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Mitigationactions.DescribeMitigationActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mitigationactions.DescribeMitigationActionRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `actionName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeMitigationActionResponse` | `describeMitigationActionResponseSchema` | `src/models/describe-mitigation-action-response.ts` |

### listMitigationActions

- **Signature**: `listMitigationActions(request?: Mitigationactions.ListMitigationActionsRequest, options?: RequestOptions): ApiPromise<ListMitigationActionsResponse, Mitigationactions.ListMitigationActionsError>`
- **Wire**: `GET /mitigationactions/actions`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMitigationActionsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Mitigationactions.ListMitigationActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mitigationactions.ListMitigationActionsRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `actionType` | `query` | — | `MitigationActionType` | no |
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
| `MitigationActionType` | `mitigationActionTypeSchema` | `src/models/mitigation-action-type.ts` |
| `ListMitigationActionsResponse` | `listMitigationActionsResponseSchema` | `src/models/list-mitigation-actions-response.ts` |

### updateMitigationAction

- **Signature**: `updateMitigationAction(request: Mitigationactions.UpdateMitigationActionRequest, options?: RequestOptions): ApiPromise<UpdateMitigationActionResponse, Mitigationactions.UpdateMitigationActionError>`
- **Wire**: `PATCH /mitigationactions/actions/{actionName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateMitigationActionResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Mitigationactions.UpdateMitigationActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mitigationactions.UpdateMitigationActionRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `actionName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `MitigationactionsActionsRequestUpdateMitigationAction` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MitigationactionsActionsRequestUpdateMitigationAction` | `mitigationactionsActionsRequestUpdateMitigationActionSchema` | `src/models/mitigationactions-actions-request-update-mitigation-action.ts` |
| `UpdateMitigationActionResponse` | `updateMitigationActionResponseSchema` | `src/models/update-mitigation-action-response.ts` |

