<!-- Generated file — do not edit; regenerated with the SDK. -->

# DynamicThingGroups — operations

Accessor: `client.dynamicThingGroups` · Source: `src/resources/dynamic-thing-groups.ts` · 3 operations · Request and error types: namespace `DynamicThingGroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDynamicThingGroup

- **Signature**: `createDynamicThingGroup(request: DynamicThingGroups.CreateDynamicThingGroupRequest, options?: RequestOptions): ApiPromise<CreateDynamicThingGroupResponse, DynamicThingGroups.CreateDynamicThingGroupError>`
- **Wire**: `POST /dynamic-thing-groups/{thingGroupName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDynamicThingGroupResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `DynamicThingGroups.CreateDynamicThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DynamicThingGroups.CreateDynamicThingGroupRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingGroupName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `DynamicThingGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DynamicThingGroupsRequest` | `dynamicThingGroupsRequestSchema` | `src/models/dynamic-thing-groups-request.ts` |
| `CreateDynamicThingGroupResponse` | `createDynamicThingGroupResponseSchema` | `src/models/create-dynamic-thing-group-response.ts` |

### deleteDynamicThingGroup

- **Signature**: `deleteDynamicThingGroup(request: DynamicThingGroups.DeleteDynamicThingGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, DynamicThingGroups.DeleteDynamicThingGroupError>`
- **Wire**: `DELETE /dynamic-thing-groups/{thingGroupName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `DynamicThingGroups.DeleteDynamicThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DynamicThingGroups.DeleteDynamicThingGroupRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingGroupName` | `path` | — | `string` | yes |
| `expectedVersion` | `query` | — | `number` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### updateDynamicThingGroup

- **Signature**: `updateDynamicThingGroup(request: DynamicThingGroups.UpdateDynamicThingGroupRequest, options?: RequestOptions): ApiPromise<UpdateDynamicThingGroupResponse, DynamicThingGroups.UpdateDynamicThingGroupError>`
- **Wire**: `PATCH /dynamic-thing-groups/{thingGroupName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDynamicThingGroupResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `DynamicThingGroups.UpdateDynamicThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DynamicThingGroups.UpdateDynamicThingGroupRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingGroupName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `DynamicThingGroupsRequestUpdateDynamicThingGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DynamicThingGroupsRequestUpdateDynamicThingGroup` | `dynamicThingGroupsRequestUpdateDynamicThingGroupSchema` | `src/models/dynamic-thing-groups-request-update-dynamic-thing-group.ts` |
| `UpdateDynamicThingGroupResponse` | `updateDynamicThingGroupResponseSchema` | `src/models/update-dynamic-thing-group-response.ts` |

