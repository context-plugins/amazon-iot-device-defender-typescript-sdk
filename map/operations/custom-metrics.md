<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomMetrics — operations

Accessor: `client.customMetrics` · Source: `src/resources/custom-metrics.ts` · 1 operation · Request and error types: namespace `CustomMetrics`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listCustomMetrics

- **Signature**: `listCustomMetrics(request?: CustomMetrics.ListCustomMetricsRequest, options?: RequestOptions): ApiPromise<ListCustomMetricsResponse, CustomMetrics.ListCustomMetricsError>`
- **Wire**: `GET /custom-metrics`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCustomMetricsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `CustomMetrics.ListCustomMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomMetrics.ListCustomMetricsRequest` (9):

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
| `ListCustomMetricsResponse` | `listCustomMetricsResponseSchema` | `src/models/list-custom-metrics-response.ts` |

