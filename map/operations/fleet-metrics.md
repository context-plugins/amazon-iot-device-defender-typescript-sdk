<!-- Generated file — do not edit; regenerated with the SDK. -->

# FleetMetrics — operations

Accessor: `client.fleetMetrics` · Source: `src/resources/fleet-metrics.ts` · 1 operation · Request and error types: namespace `FleetMetrics`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listFleetMetrics

- **Signature**: `listFleetMetrics(request?: FleetMetrics.ListFleetMetricsRequest, options?: RequestOptions): ApiPromise<ListFleetMetricsResponse, FleetMetrics.ListFleetMetricsError>`
- **Wire**: `GET /fleet-metrics`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFleetMetricsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `FleetMetrics.ListFleetMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FleetMetrics.ListFleetMetricsRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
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
| `ListFleetMetricsResponse` | `listFleetMetricsResponseSchema` | `src/models/list-fleet-metrics-response.ts` |

