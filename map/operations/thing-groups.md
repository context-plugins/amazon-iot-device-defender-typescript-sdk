<!-- Generated file — do not edit; regenerated with the SDK. -->

# ThingGroups — operations

Accessor: `client.thingGroups` · Source: `src/resources/thing-groups.ts` · 9 operations · Request and error types: namespace `ThingGroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addThingToThingGroup

- **Signature**: `addThingToThingGroup(request: ThingGroups.AddThingToThingGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ThingGroups.AddThingToThingGroupError>`
- **Wire**: `PUT /thing-groups/addThingToThingGroup`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingGroups.AddThingToThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.AddThingToThingGroupRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `ThingGroupsAddThingToThingGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingGroupsAddThingToThingGroupRequest` | `thingGroupsAddThingToThingGroupRequestSchema` | `src/models/thing-groups-add-thing-to-thing-group-request.ts` |

### createThingGroup

- **Signature**: `createThingGroup(request: ThingGroups.CreateThingGroupRequest, options?: RequestOptions): ApiPromise<CreateThingGroupResponse, ThingGroups.CreateThingGroupError>`
- **Wire**: `POST /thing-groups/{thingGroupName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateThingGroupResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingGroups.CreateThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.CreateThingGroupRequest` (9):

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
| `body` | `body` | — | `ThingGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingGroupsRequest` | `thingGroupsRequestSchema` | `src/models/thing-groups-request.ts` |
| `CreateThingGroupResponse` | `createThingGroupResponseSchema` | `src/models/create-thing-group-response.ts` |

### deleteThingGroup

- **Signature**: `deleteThingGroup(request: ThingGroups.DeleteThingGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ThingGroups.DeleteThingGroupError>`
- **Wire**: `DELETE /thing-groups/{thingGroupName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingGroups.DeleteThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.DeleteThingGroupRequest` (9):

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

### describeThingGroup

- **Signature**: `describeThingGroup(request: ThingGroups.DescribeThingGroupRequest, options?: RequestOptions): ApiPromise<DescribeThingGroupResponse, ThingGroups.DescribeThingGroupError>`
- **Wire**: `GET /thing-groups/{thingGroupName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeThingGroupResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingGroups.DescribeThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.DescribeThingGroupRequest` (8):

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

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeThingGroupResponse` | `describeThingGroupResponseSchema` | `src/models/describe-thing-group-response.ts` |

### listThingGroups

- **Signature**: `listThingGroups(request?: ThingGroups.ListThingGroupsRequest, options?: RequestOptions): ApiPromise<ListThingGroupsResponse, ThingGroups.ListThingGroupsError>`
- **Wire**: `GET /thing-groups`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingGroupsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingGroups.ListThingGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.ListThingGroupsRequest` (12):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `parentGroup` | `query` | — | `string` | no |
| `namePrefixFilter` | `query` | — | `string` | no |
| `recursive` | `query` | — | `boolean` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListThingGroupsResponse` | `listThingGroupsResponseSchema` | `src/models/list-thing-groups-response.ts` |

### listThingsInThingGroup

- **Signature**: `listThingsInThingGroup(request: ThingGroups.ListThingsInThingGroupRequest, options?: RequestOptions): ApiPromise<ListThingsInThingGroupResponse, ThingGroups.ListThingsInThingGroupError>`
- **Wire**: `GET /thing-groups/{thingGroupName}/things`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListThingsInThingGroupResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingGroups.ListThingsInThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.ListThingsInThingGroupRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingGroupName` | `path` | — | `string` | yes |
| `recursive` | `query` | — | `boolean` | no |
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
| `ListThingsInThingGroupResponse` | `listThingsInThingGroupResponseSchema` | `src/models/list-things-in-thing-group-response.ts` |

### removeThingFromThingGroup

- **Signature**: `removeThingFromThingGroup(request: ThingGroups.RemoveThingFromThingGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ThingGroups.RemoveThingFromThingGroupError>`
- **Wire**: `PUT /thing-groups/removeThingFromThingGroup`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingGroups.RemoveThingFromThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.RemoveThingFromThingGroupRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `ThingGroupsRemoveThingFromThingGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingGroupsRemoveThingFromThingGroupRequest` | `thingGroupsRemoveThingFromThingGroupRequestSchema` | `src/models/thing-groups-remove-thing-from-thing-group-request.ts` |

### updateThingGroup

- **Signature**: `updateThingGroup(request: ThingGroups.UpdateThingGroupRequest, options?: RequestOptions): ApiPromise<UpdateThingGroupResponse, ThingGroups.UpdateThingGroupError>`
- **Wire**: `PATCH /thing-groups/{thingGroupName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateThingGroupResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingGroups.UpdateThingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.UpdateThingGroupRequest` (9):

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
| `body` | `body` | — | `ThingGroupsRequestUpdateThingGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingGroupsRequestUpdateThingGroup` | `thingGroupsRequestUpdateThingGroupSchema` | `src/models/thing-groups-request-update-thing-group.ts` |
| `UpdateThingGroupResponse` | `updateThingGroupResponseSchema` | `src/models/update-thing-group-response.ts` |

### updateThingGroupsForThing

- **Signature**: `updateThingGroupsForThing(request: ThingGroups.UpdateThingGroupsForThingRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ThingGroups.UpdateThingGroupsForThingError>`
- **Wire**: `PUT /thing-groups/updateThingGroupsForThing`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ThingGroups.UpdateThingGroupsForThingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ThingGroups.UpdateThingGroupsForThingRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `ThingGroupsUpdateThingGroupsForThingRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThingGroupsUpdateThingGroupsForThingRequest` | `thingGroupsUpdateThingGroupsForThingRequestSchema` | `src/models/thing-groups-update-thing-groups-for-thing-request.ts` |

