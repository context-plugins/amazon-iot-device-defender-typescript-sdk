<!-- Generated file — do not edit; regenerated with the SDK. -->

# FleetMetric — operations

Accessor: `client.fleetMetric` · Source: `src/resources/fleet-metric.ts` · 4 operations · Request and error types: namespace `FleetMetric`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createFleetMetric

- **Signature**: `createFleetMetric(request: FleetMetric.CreateFleetMetricRequest, options?: RequestOptions): ApiPromise<CreateFleetMetricResponse, FleetMetric.CreateFleetMetricError>`
- **Wire**: `PUT /fleet-metric/{metricName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFleetMetricResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `FleetMetric.CreateFleetMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"error487"` [487] `unknown` · `"error488"` [488] `unknown` · `"error489"` [489] `unknown` · `"error490"` [490] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FleetMetric.CreateFleetMetricRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `metricName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `FleetMetricRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FleetMetricRequest` | `fleetMetricRequestSchema` | `src/models/fleet-metric-request.ts` |
| `CreateFleetMetricResponse` | `createFleetMetricResponseSchema` | `src/models/create-fleet-metric-response.ts` |

### deleteFleetMetric

- **Signature**: `deleteFleetMetric(request: FleetMetric.DeleteFleetMetricRequest, options?: RequestOptions): ApiPromise<undefined, FleetMetric.DeleteFleetMetricError>`
- **Wire**: `DELETE /fleet-metric/{metricName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `FleetMetric.DeleteFleetMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FleetMetric.DeleteFleetMetricRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `metricName` | `path` | — | `string` | yes |
| `expectedVersion` | `query` | — | `number` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### describeFleetMetric

- **Signature**: `describeFleetMetric(request: FleetMetric.DescribeFleetMetricRequest, options?: RequestOptions): ApiPromise<DescribeFleetMetricResponse, FleetMetric.DescribeFleetMetricError>`
- **Wire**: `GET /fleet-metric/{metricName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeFleetMetricResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `FleetMetric.DescribeFleetMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FleetMetric.DescribeFleetMetricRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `metricName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeFleetMetricResponse` | `describeFleetMetricResponseSchema` | `src/models/describe-fleet-metric-response.ts` |

### updateFleetMetric

- **Signature**: `updateFleetMetric(request: FleetMetric.UpdateFleetMetricRequest, options?: RequestOptions): ApiPromise<undefined, FleetMetric.UpdateFleetMetricError>`
- **Wire**: `PATCH /fleet-metric/{metricName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `FleetMetric.UpdateFleetMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"error487"` [487] `unknown` · `"error488"` [488] `unknown` · `"error489"` [489] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FleetMetric.UpdateFleetMetricRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `metricName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `FleetMetricRequestUpdateFleetMetric` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FleetMetricRequestUpdateFleetMetric` | `fleetMetricRequestUpdateFleetMetricSchema` | `src/models/fleet-metric-request-update-fleet-metric.ts` |

