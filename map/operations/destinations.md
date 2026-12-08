<!-- Generated file — do not edit; regenerated with the SDK. -->

# Destinations — operations

Accessor: `client.destinations` · Source: `src/resources/destinations.ts` · 5 operations · Request and error types: namespace `Destinations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTopicRuleDestination

- **Signature**: `createTopicRuleDestination(request: Destinations.CreateTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise<CreateTopicRuleDestinationResponse, Destinations.CreateTopicRuleDestinationError>`
- **Wire**: `POST /destinations`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateTopicRuleDestinationResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Destinations.CreateTopicRuleDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Destinations.CreateTopicRuleDestinationRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `DestinationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DestinationsRequest` | `destinationsRequestSchema` | `src/models/destinations-request.ts` |
| `CreateTopicRuleDestinationResponse` | `createTopicRuleDestinationResponseSchema` | `src/models/create-topic-rule-destination-response.ts` |

### deleteTopicRuleDestination

- **Signature**: `deleteTopicRuleDestination(request: Destinations.DeleteTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Destinations.DeleteTopicRuleDestinationError>`
- **Wire**: `DELETE /destinations/{arn}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Destinations.DeleteTopicRuleDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Destinations.DeleteTopicRuleDestinationRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### getTopicRuleDestination

- **Signature**: `getTopicRuleDestination(request: Destinations.GetTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise<GetTopicRuleDestinationResponse, Destinations.GetTopicRuleDestinationError>`
- **Wire**: `GET /destinations/{arn}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTopicRuleDestinationResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Destinations.GetTopicRuleDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Destinations.GetTopicRuleDestinationRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTopicRuleDestinationResponse` | `getTopicRuleDestinationResponseSchema` | `src/models/get-topic-rule-destination-response.ts` |

### listTopicRuleDestinations

- **Signature**: `listTopicRuleDestinations(request?: Destinations.ListTopicRuleDestinationsRequest, options?: RequestOptions): ApiPromise<ListTopicRuleDestinationsResponse, Destinations.ListTopicRuleDestinationsError>`
- **Wire**: `GET /destinations`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTopicRuleDestinationsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Destinations.ListTopicRuleDestinationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Destinations.ListTopicRuleDestinationsRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTopicRuleDestinationsResponse` | `listTopicRuleDestinationsResponseSchema` | `src/models/list-topic-rule-destinations-response.ts` |

### updateTopicRuleDestination

- **Signature**: `updateTopicRuleDestination(request: Destinations.UpdateTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Destinations.UpdateTopicRuleDestinationError>`
- **Wire**: `PATCH /destinations`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Destinations.UpdateTopicRuleDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Destinations.UpdateTopicRuleDestinationRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `DestinationsRequestUpdateTopicRuleDestination` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DestinationsRequestUpdateTopicRuleDestination` | `destinationsRequestUpdateTopicRuleDestinationSchema` | `src/models/destinations-request-update-topic-rule-destination.ts` |

