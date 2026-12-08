<!-- Generated file — do not edit; regenerated with the SDK. -->

# PrincipalPolicies — operations

Accessor: `client.principalPolicies` · Source: `src/resources/principal-policies.ts` · 3 operations · Request and error types: namespace `PrincipalPolicies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachPrincipalPolicy

- **Signature**: `attachPrincipalPolicy(request: PrincipalPolicies.AttachPrincipalPolicyRequest, options?: RequestOptions): ApiPromise<undefined, PrincipalPolicies.AttachPrincipalPolicyError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `PUT /principal-policies/{policyName}#x-amzn-iot-principal`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `PrincipalPolicies.AttachPrincipalPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PrincipalPolicies.AttachPrincipalPolicyRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `policyName` | `path` | — | `string` | yes |
| `xAmznIotPrincipal` | `header` | `x-amzn-iot-principal` | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### detachPrincipalPolicy

- **Signature**: `detachPrincipalPolicy(request: PrincipalPolicies.DetachPrincipalPolicyRequest, options?: RequestOptions): ApiPromise<undefined, PrincipalPolicies.DetachPrincipalPolicyError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `DELETE /principal-policies/{policyName}#x-amzn-iot-principal`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `PrincipalPolicies.DetachPrincipalPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PrincipalPolicies.DetachPrincipalPolicyRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `policyName` | `path` | — | `string` | yes |
| `xAmznIotPrincipal` | `header` | `x-amzn-iot-principal` | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### listPrincipalPolicies

- **Signature**: `listPrincipalPolicies(request: PrincipalPolicies.ListPrincipalPoliciesRequest, options?: RequestOptions): ApiPromise<ListPrincipalPoliciesResponse, PrincipalPolicies.ListPrincipalPoliciesError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /principal-policies#x-amzn-iot-principal`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPrincipalPoliciesResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `PrincipalPolicies.ListPrincipalPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PrincipalPolicies.ListPrincipalPoliciesRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `marker` | `query` | — | `string` | no |
| `pageSize` | `query` | — | `number` | no |
| `isAscendingOrder` | `query` | — | `boolean` | no |
| `xAmznIotPrincipal` | `header` | `x-amzn-iot-principal` | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPrincipalPoliciesResponse` | `listPrincipalPoliciesResponseSchema` | `src/models/list-principal-policies-response.ts` |

