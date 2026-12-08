<!-- Generated file — do not edit; regenerated with the SDK. -->

# DefaultAuthorizer — operations

Accessor: `client.defaultAuthorizer` · Source: `src/resources/default-authorizer.ts` · 3 operations · Request and error types: namespace `DefaultAuthorizer`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### clearDefaultAuthorizer

- **Signature**: `clearDefaultAuthorizer(request?: DefaultAuthorizer.ClearDefaultAuthorizerRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, DefaultAuthorizer.ClearDefaultAuthorizerError>`
- **Wire**: `DELETE /default-authorizer`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `DefaultAuthorizer.ClearDefaultAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DefaultAuthorizer.ClearDefaultAuthorizerRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### describeDefaultAuthorizer

- **Signature**: `describeDefaultAuthorizer(request?: DefaultAuthorizer.DescribeDefaultAuthorizerRequest, options?: RequestOptions): ApiPromise<DescribeDefaultAuthorizerResponse, DefaultAuthorizer.DescribeDefaultAuthorizerError>`
- **Wire**: `GET /default-authorizer`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDefaultAuthorizerResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `DefaultAuthorizer.DescribeDefaultAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DefaultAuthorizer.DescribeDefaultAuthorizerRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDefaultAuthorizerResponse` | `describeDefaultAuthorizerResponseSchema` | `src/models/describe-default-authorizer-response.ts` |

### setDefaultAuthorizer

- **Signature**: `setDefaultAuthorizer(request: DefaultAuthorizer.SetDefaultAuthorizerRequest, options?: RequestOptions): ApiPromise<SetDefaultAuthorizerResponse, DefaultAuthorizer.SetDefaultAuthorizerError>`
- **Wire**: `POST /default-authorizer`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SetDefaultAuthorizerResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `DefaultAuthorizer.SetDefaultAuthorizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DefaultAuthorizer.SetDefaultAuthorizerRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `DefaultAuthorizerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DefaultAuthorizerRequest` | `defaultAuthorizerRequestSchema` | `src/models/default-authorizer-request.ts` |
| `SetDefaultAuthorizerResponse` | `setDefaultAuthorizerResponseSchema` | `src/models/set-default-authorizer-response.ts` |

