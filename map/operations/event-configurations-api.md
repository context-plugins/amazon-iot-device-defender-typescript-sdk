<!-- Generated file — do not edit; regenerated with the SDK. -->

# EventConfigurationsApi — operations

Accessor: `client.eventConfigurationsApi` · Source: `src/resources/event-configurations-api.ts` · 2 operations · Request and error types: namespace `EventConfigurationsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeEventConfigurations

- **Signature**: `describeEventConfigurations(request?: EventConfigurationsApi.DescribeEventConfigurationsRequest, options?: RequestOptions): ApiPromise<DescribeEventConfigurationsResponse, EventConfigurationsApi.DescribeEventConfigurationsError>`
- **Wire**: `GET /event-configurations`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeEventConfigurationsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `EventConfigurationsApi.DescribeEventConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventConfigurationsApi.DescribeEventConfigurationsRequest` (7):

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
| `DescribeEventConfigurationsResponse` | `describeEventConfigurationsResponseSchema` | `src/models/describe-event-configurations-response.ts` |

### updateEventConfigurations

- **Signature**: `updateEventConfigurations(request: EventConfigurationsApi.UpdateEventConfigurationsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, EventConfigurationsApi.UpdateEventConfigurationsError>`
- **Wire**: `PATCH /event-configurations`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `EventConfigurationsApi.UpdateEventConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventConfigurationsApi.UpdateEventConfigurationsRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `EventConfigurationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventConfigurationsRequest` | `eventConfigurationsRequestSchema` | `src/models/event-configurations-request.ts` |

