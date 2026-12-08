<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomMetric — operations

Accessor: `client.customMetric` · Source: `src/resources/custom-metric.ts` · 4 operations · Request and error types: namespace `CustomMetric`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCustomMetric

- **Signature**: `createCustomMetric(request: CustomMetric.CreateCustomMetricRequest, options?: RequestOptions): ApiPromise<CreateCustomMetricResponse, CustomMetric.CreateCustomMetricError>`
- **Wire**: `POST /custom-metric/{metricName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCustomMetricResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `CustomMetric.CreateCustomMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomMetric.CreateCustomMetricRequest` (9):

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
| `body` | `body` | — | `CustomMetricRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomMetricRequest` | `customMetricRequestSchema` | `src/models/custom-metric-request.ts` |
| `CreateCustomMetricResponse` | `createCustomMetricResponseSchema` | `src/models/create-custom-metric-response.ts` |

### deleteCustomMetric

- **Signature**: `deleteCustomMetric(request: CustomMetric.DeleteCustomMetricRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomMetric.DeleteCustomMetricError>`
- **Wire**: `DELETE /custom-metric/{metricName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `CustomMetric.DeleteCustomMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomMetric.DeleteCustomMetricRequest` (8):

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

### describeCustomMetric

- **Signature**: `describeCustomMetric(request: CustomMetric.DescribeCustomMetricRequest, options?: RequestOptions): ApiPromise<DescribeCustomMetricResponse, CustomMetric.DescribeCustomMetricError>`
- **Wire**: `GET /custom-metric/{metricName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeCustomMetricResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `CustomMetric.DescribeCustomMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomMetric.DescribeCustomMetricRequest` (8):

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
| `DescribeCustomMetricResponse` | `describeCustomMetricResponseSchema` | `src/models/describe-custom-metric-response.ts` |

### updateCustomMetric

- **Signature**: `updateCustomMetric(request: CustomMetric.UpdateCustomMetricRequest, options?: RequestOptions): ApiPromise<UpdateCustomMetricResponse, CustomMetric.UpdateCustomMetricError>`
- **Wire**: `PATCH /custom-metric/{metricName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCustomMetricResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `CustomMetric.UpdateCustomMetricError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomMetric.UpdateCustomMetricRequest` (9):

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
| `body` | `body` | — | `CustomMetricRequestUpdateCustomMetric` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomMetricRequestUpdateCustomMetric` | `customMetricRequestUpdateCustomMetricSchema` | `src/models/custom-metric-request-update-custom-metric.ts` |
| `UpdateCustomMetricResponse` | `updateCustomMetricResponseSchema` | `src/models/update-custom-metric-response.ts` |

