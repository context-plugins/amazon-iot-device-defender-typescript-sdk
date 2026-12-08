<!-- Generated file — do not edit; regenerated with the SDK. -->

# V2LoggingLevel — operations

Accessor: `client.v2LoggingLevel` · Source: `src/resources/v2-logging-level.ts` · 3 operations · Request and error types: namespace `V2LoggingLevel`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteV2LoggingLevel

- **Signature**: `deleteV2LoggingLevel(request: V2LoggingLevel.DeleteV2LoggingLevelRequest, options?: RequestOptions): ApiPromise<undefined, V2LoggingLevel.DeleteV2LoggingLevelError>`
- **Wire**: `DELETE /v2LoggingLevel#targetType&targetName`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `V2LoggingLevel.DeleteV2LoggingLevelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `V2LoggingLevel.DeleteV2LoggingLevelRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `targetType` | `query` | — | `LogTargetType` | yes |
| `targetName` | `query` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LogTargetType` | `logTargetTypeSchema` | `src/models/log-target-type.ts` |

### listV2LoggingLevels

- **Signature**: `listV2LoggingLevels(request?: V2LoggingLevel.ListV2LoggingLevelsRequest, options?: RequestOptions): ApiPromise<ListV2LoggingLevelsResponse, V2LoggingLevel.ListV2LoggingLevelsError>`
- **Wire**: `GET /v2LoggingLevel`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListV2LoggingLevelsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `V2LoggingLevel.ListV2LoggingLevelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `V2LoggingLevel.ListV2LoggingLevelsRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `targetType` | `query` | — | `LogTargetType` | no |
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
| `LogTargetType` | `logTargetTypeSchema` | `src/models/log-target-type.ts` |
| `ListV2LoggingLevelsResponse` | `listV2LoggingLevelsResponseSchema` | `src/models/list-v2-logging-levels-response.ts` |

### setV2LoggingLevel

- **Signature**: `setV2LoggingLevel(request: V2LoggingLevel.SetV2LoggingLevelRequest, options?: RequestOptions): ApiPromise<undefined, V2LoggingLevel.SetV2LoggingLevelError>`
- **Wire**: `POST /v2LoggingLevel`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `V2LoggingLevel.SetV2LoggingLevelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `V2LoggingLevel.SetV2LoggingLevelRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `V2LoggingLevelRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2LoggingLevelRequest` | `v2LoggingLevelRequestSchema` | `src/models/v2-logging-level-request.ts` |

