<!-- Generated file — do not edit; regenerated with the SDK. -->

# LoggingOptionsApi — operations

Accessor: `client.loggingOptionsApi` · Source: `src/resources/logging-options-api.ts` · 2 operations · Request and error types: namespace `LoggingOptionsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLoggingOptions

- **Signature**: `getLoggingOptions(request?: LoggingOptionsApi.GetLoggingOptionsRequest, options?: RequestOptions): ApiPromise<GetLoggingOptionsResponse, LoggingOptionsApi.GetLoggingOptionsError>`
- **Wire**: `GET /loggingOptions`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetLoggingOptionsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `LoggingOptionsApi.GetLoggingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoggingOptionsApi.GetLoggingOptionsRequest` (7):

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
| `GetLoggingOptionsResponse` | `getLoggingOptionsResponseSchema` | `src/models/get-logging-options-response.ts` |

### setLoggingOptions

- **Signature**: `setLoggingOptions(request: LoggingOptionsApi.SetLoggingOptionsRequest, options?: RequestOptions): ApiPromise<undefined, LoggingOptionsApi.SetLoggingOptionsError>`
- **Wire**: `POST /loggingOptions`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `LoggingOptionsApi.SetLoggingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoggingOptionsApi.SetLoggingOptionsRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `LoggingOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `LoggingOptionsRequest` | `loggingOptionsRequestSchema` | `src/models/logging-options-request.ts` |

