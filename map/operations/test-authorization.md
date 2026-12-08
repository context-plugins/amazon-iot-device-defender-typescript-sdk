<!-- Generated file — do not edit; regenerated with the SDK. -->

# TestAuthorization — operations

Accessor: `client.testAuthorization` · Source: `src/resources/test-authorization.ts` · 1 operation · Request and error types: namespace `TestAuthorization`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### testAuthorization

- **Signature**: `testAuthorization(request: TestAuthorization.TestAuthorizationRequestParams, options?: RequestOptions): ApiPromise<TestAuthorizationResponse, TestAuthorization.TestAuthorizationError>`
- **Wire**: `POST /test-authorization`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TestAuthorizationResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `TestAuthorization.TestAuthorizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TestAuthorization.TestAuthorizationRequestParams` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `clientId` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `TestAuthorizationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TestAuthorizationRequest` | `testAuthorizationRequestSchema` | `src/models/test-authorization-request.ts` |
| `TestAuthorizationResponse` | `testAuthorizationResponseSchema` | `src/models/test-authorization-response.ts` |

