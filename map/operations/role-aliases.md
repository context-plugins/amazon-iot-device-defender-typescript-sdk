<!-- Generated file — do not edit; regenerated with the SDK. -->

# RoleAliases — operations

Accessor: `client.roleAliases` · Source: `src/resources/role-aliases.ts` · 5 operations · Request and error types: namespace `RoleAliases`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRoleAlias

- **Signature**: `createRoleAlias(request: RoleAliases.CreateRoleAliasRequest, options?: RequestOptions): ApiPromise<CreateRoleAliasResponse, RoleAliases.CreateRoleAliasError>`
- **Wire**: `POST /role-aliases/{roleAlias}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRoleAliasResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `RoleAliases.CreateRoleAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoleAliases.CreateRoleAliasRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `roleAlias` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `RoleAliasesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoleAliasesRequest` | `roleAliasesRequestSchema` | `src/models/role-aliases-request.ts` |
| `CreateRoleAliasResponse` | `createRoleAliasResponseSchema` | `src/models/create-role-alias-response.ts` |

### deleteRoleAlias

- **Signature**: `deleteRoleAlias(request: RoleAliases.DeleteRoleAliasRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, RoleAliases.DeleteRoleAliasError>`
- **Wire**: `DELETE /role-aliases/{roleAlias}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `RoleAliases.DeleteRoleAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoleAliases.DeleteRoleAliasRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `roleAlias` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### describeRoleAlias

- **Signature**: `describeRoleAlias(request: RoleAliases.DescribeRoleAliasRequest, options?: RequestOptions): ApiPromise<DescribeRoleAliasResponse, RoleAliases.DescribeRoleAliasError>`
- **Wire**: `GET /role-aliases/{roleAlias}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeRoleAliasResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `RoleAliases.DescribeRoleAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoleAliases.DescribeRoleAliasRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `roleAlias` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeRoleAliasResponse` | `describeRoleAliasResponseSchema` | `src/models/describe-role-alias-response.ts` |

### listRoleAliases

- **Signature**: `listRoleAliases(request?: RoleAliases.ListRoleAliasesRequest, options?: RequestOptions): ApiPromise<ListRoleAliasesResponse, RoleAliases.ListRoleAliasesError>`
- **Wire**: `GET /role-aliases`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRoleAliasesResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `RoleAliases.ListRoleAliasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoleAliases.ListRoleAliasesRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pageSize` | `query` | — | `number` | no |
| `marker` | `query` | — | `string` | no |
| `isAscendingOrder` | `query` | — | `boolean` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRoleAliasesResponse` | `listRoleAliasesResponseSchema` | `src/models/list-role-aliases-response.ts` |

### updateRoleAlias

- **Signature**: `updateRoleAlias(request: RoleAliases.UpdateRoleAliasRequest, options?: RequestOptions): ApiPromise<UpdateRoleAliasResponse, RoleAliases.UpdateRoleAliasError>`
- **Wire**: `PUT /role-aliases/{roleAlias}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRoleAliasResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `RoleAliases.UpdateRoleAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RoleAliases.UpdateRoleAliasRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `roleAlias` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `RoleAliasesRequestUpdateRoleAlias` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoleAliasesRequestUpdateRoleAlias` | `roleAliasesRequestUpdateRoleAliasSchema` | `src/models/role-aliases-request-update-role-alias.ts` |
| `UpdateRoleAliasResponse` | `updateRoleAliasResponseSchema` | `src/models/update-role-alias-response.ts` |

