<!-- Generated file — do not edit; regenerated with the SDK. -->

# Authorizer — operations

Accessor: `client.authorizer` · Source: `src/resources/authorizer.ts` · 5 operations · Request and error types: namespace `Authorizer`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAuthorizer

- **Signature**: `createAuthorizer(request: Authorizer.CreateAuthorizerRequest, options?: RequestOptions): ApiPromise<CreateAuthorizerResponse, Authorizer.CreateAuthorizerError>`
- **Wire**: `POST /authorizer/{authorizerName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAuthorizerResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Authorizer.CreateAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorizer.CreateAuthorizerRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `authorizerName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuthorizerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthorizerRequest` | `authorizerRequestSchema` | `src/models/authorizer-request.ts` |
| `CreateAuthorizerResponse` | `createAuthorizerResponseSchema` | `src/models/create-authorizer-response.ts` |

### deleteAuthorizer

- **Signature**: `deleteAuthorizer(request: Authorizer.DeleteAuthorizerRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Authorizer.DeleteAuthorizerError>`
- **Wire**: `DELETE /authorizer/{authorizerName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Authorizer.DeleteAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorizer.DeleteAuthorizerRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `authorizerName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### describeAuthorizer

- **Signature**: `describeAuthorizer(request: Authorizer.DescribeAuthorizerRequest, options?: RequestOptions): ApiPromise<DescribeAuthorizerResponse, Authorizer.DescribeAuthorizerError>`
- **Wire**: `GET /authorizer/{authorizerName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAuthorizerResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Authorizer.DescribeAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorizer.DescribeAuthorizerRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `authorizerName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAuthorizerResponse` | `describeAuthorizerResponseSchema` | `src/models/describe-authorizer-response.ts` |

### testInvokeAuthorizer

- **Signature**: `testInvokeAuthorizer(request: Authorizer.TestInvokeAuthorizerRequest, options?: RequestOptions): ApiPromise<TestInvokeAuthorizerResponse, Authorizer.TestInvokeAuthorizerError>`
- **Wire**: `POST /authorizer/{authorizerName}/test`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TestInvokeAuthorizerResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Authorizer.TestInvokeAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorizer.TestInvokeAuthorizerRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `authorizerName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuthorizerTestRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthorizerTestRequest` | `authorizerTestRequestSchema` | `src/models/authorizer-test-request.ts` |
| `TestInvokeAuthorizerResponse` | `testInvokeAuthorizerResponseSchema` | `src/models/test-invoke-authorizer-response.ts` |

### updateAuthorizer

- **Signature**: `updateAuthorizer(request: Authorizer.UpdateAuthorizerRequest, options?: RequestOptions): ApiPromise<UpdateAuthorizerResponse, Authorizer.UpdateAuthorizerError>`
- **Wire**: `PUT /authorizer/{authorizerName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAuthorizerResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Authorizer.UpdateAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorizer.UpdateAuthorizerRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `authorizerName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `AuthorizerRequestUpdateAuthorizer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthorizerRequestUpdateAuthorizer` | `authorizerRequestUpdateAuthorizerSchema` | `src/models/authorizer-request-update-authorizer.ts` |
| `UpdateAuthorizerResponse` | `updateAuthorizerResponseSchema` | `src/models/update-authorizer-response.ts` |

