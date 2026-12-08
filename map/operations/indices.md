<!-- Generated file — do not edit; regenerated with the SDK. -->

# Indices — operations

Accessor: `client.indices` · Source: `src/resources/indices.ts` · 7 operations · Request and error types: namespace `Indices`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeIndex

- **Signature**: `describeIndex(request: Indices.DescribeIndexRequest, options?: RequestOptions): ApiPromise<DescribeIndexResponse, Indices.DescribeIndexError>`
- **Wire**: `GET /indices/{indexName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeIndexResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Indices.DescribeIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.DescribeIndexRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `indexName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeIndexResponse` | `describeIndexResponseSchema` | `src/models/describe-index-response.ts` |

### getBucketsAggregation

- **Signature**: `getBucketsAggregation(request: Indices.GetBucketsAggregationRequest, options?: RequestOptions): ApiPromise<GetBucketsAggregationResponse, Indices.GetBucketsAggregationError>`
- **Wire**: `POST /indices/buckets`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetBucketsAggregationResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Indices.GetBucketsAggregationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"error487"` [487] `unknown` · `"error488"` [488] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.GetBucketsAggregationRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `IndicesBucketsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `IndicesBucketsRequest` | `indicesBucketsRequestSchema` | `src/models/indices-buckets-request.ts` |
| `GetBucketsAggregationResponse` | `getBucketsAggregationResponseSchema` | `src/models/get-buckets-aggregation-response.ts` |

### getCardinality

- **Signature**: `getCardinality(request: Indices.GetCardinalityRequest, options?: RequestOptions): ApiPromise<GetCardinalityResponse, Indices.GetCardinalityError>`
- **Wire**: `POST /indices/cardinality`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCardinalityResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Indices.GetCardinalityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"error487"` [487] `unknown` · `"error488"` [488] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.GetCardinalityRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `IndicesCardinalityRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `IndicesCardinalityRequest` | `indicesCardinalityRequestSchema` | `src/models/indices-cardinality-request.ts` |
| `GetCardinalityResponse` | `getCardinalityResponseSchema` | `src/models/get-cardinality-response.ts` |

### getPercentiles

- **Signature**: `getPercentiles(request: Indices.GetPercentilesRequest, options?: RequestOptions): ApiPromise<GetPercentilesResponse, Indices.GetPercentilesError>`
- **Wire**: `POST /indices/percentiles`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetPercentilesResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Indices.GetPercentilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"error487"` [487] `unknown` · `"error488"` [488] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.GetPercentilesRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `IndicesPercentilesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `IndicesPercentilesRequest` | `indicesPercentilesRequestSchema` | `src/models/indices-percentiles-request.ts` |
| `GetPercentilesResponse` | `getPercentilesResponseSchema` | `src/models/get-percentiles-response.ts` |

### getStatistics

- **Signature**: `getStatistics(request: Indices.GetStatisticsRequest, options?: RequestOptions): ApiPromise<GetStatisticsResponse, Indices.GetStatisticsError>`
- **Wire**: `POST /indices/statistics`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetStatisticsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Indices.GetStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"error487"` [487] `unknown` · `"error488"` [488] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.GetStatisticsRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `IndicesStatisticsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `IndicesStatisticsRequest` | `indicesStatisticsRequestSchema` | `src/models/indices-statistics-request.ts` |
| `GetStatisticsResponse` | `getStatisticsResponseSchema` | `src/models/get-statistics-response.ts` |

### listIndices

- **Signature**: `listIndices(request?: Indices.ListIndicesRequest, options?: RequestOptions): ApiPromise<ListIndicesResponse, Indices.ListIndicesError>`
- **Wire**: `GET /indices`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIndicesResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Indices.ListIndicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.ListIndicesRequest` (9):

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
| `ListIndicesResponse` | `listIndicesResponseSchema` | `src/models/list-indices-response.ts` |

### searchIndex

- **Signature**: `searchIndex(request: Indices.SearchIndexRequest, options?: RequestOptions): ApiPromise<SearchIndexResponse, Indices.SearchIndexError>`
- **Wire**: `POST /indices/search`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchIndexResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Indices.SearchIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"error487"` [487] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Indices.SearchIndexRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `IndicesSearchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `IndicesSearchRequest` | `indicesSearchRequestSchema` | `src/models/indices-search-request.ts` |
| `SearchIndexResponse` | `searchIndexResponseSchema` | `src/models/search-index-response.ts` |

