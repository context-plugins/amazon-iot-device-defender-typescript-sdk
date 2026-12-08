<!-- Generated file — do not edit; regenerated with the SDK. -->

# V2LoggingOptions — operations

Accessor: `client.v2LoggingOptions` · Source: `src/resources/v2-logging-options.ts` · 2 operations · Request and error types: namespace `V2LoggingOptions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getV2LoggingOptions

- **Signature**: `getV2LoggingOptions(request?: V2LoggingOptions.GetV2LoggingOptionsRequest, options?: RequestOptions): ApiPromise<GetV2LoggingOptionsResponse, V2LoggingOptions.GetV2LoggingOptionsError>`
- **Wire**: `GET /v2LoggingOptions`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetV2LoggingOptionsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `V2LoggingOptions.GetV2LoggingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `V2LoggingOptions.GetV2LoggingOptionsRequest` (7):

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
| `GetV2LoggingOptionsResponse` | `getV2LoggingOptionsResponseSchema` | `src/models/get-v2-logging-options-response.ts` |

### setV2LoggingOptions

- **Signature**: `setV2LoggingOptions(request: V2LoggingOptions.SetV2LoggingOptionsRequest, options?: RequestOptions): ApiPromise<undefined, V2LoggingOptions.SetV2LoggingOptionsError>`
- **Wire**: `POST /v2LoggingOptions`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `V2LoggingOptions.SetV2LoggingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `V2LoggingOptions.SetV2LoggingOptionsRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `V2LoggingOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2LoggingOptionsRequest` | `v2LoggingOptionsRequestSchema` | `src/models/v2-logging-options-request.ts` |

