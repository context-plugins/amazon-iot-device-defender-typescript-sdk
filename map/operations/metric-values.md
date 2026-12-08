<!-- Generated file — do not edit; regenerated with the SDK. -->

# MetricValues — operations

Accessor: `client.metricValues` · Source: `src/resources/metric-values.ts` · 1 operation · Request and error types: namespace `MetricValues`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listMetricValues

- **Signature**: `listMetricValues(request: MetricValues.ListMetricValuesRequest, options?: RequestOptions): ApiPromise<ListMetricValuesResponse, MetricValues.ListMetricValuesError>`
- **Wire**: `GET /metric-values#thingName&metricName&startTime&endTime`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMetricValuesResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `MetricValues.ListMetricValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetricValues.ListMetricValuesRequest` (15):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `query` | — | `string` | yes |
| `metricName` | `query` | — | `string` | yes |
| `startTime` | `query` | — | `Date` (date-time) | yes |
| `endTime` | `query` | — | `Date` (date-time) | yes |
| `dimensionName` | `query` | — | `string` | no |
| `dimensionValueOperator` | `query` | — | `DimensionValueOperator` | no |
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
| `DimensionValueOperator` | `dimensionValueOperatorSchema` | `src/models/dimension-value-operator.ts` |
| `ListMetricValuesResponse` | `listMetricValuesResponseSchema` | `src/models/list-metric-values-response.ts` |

