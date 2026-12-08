<!-- Generated file — do not edit; regenerated with the SDK. -->

# Authorizers — operations

Accessor: `client.authorizers` · Source: `src/resources/authorizers.ts` · 1 operation · Request and error types: namespace `Authorizers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listAuthorizers

- **Signature**: `listAuthorizers(request?: Authorizers.ListAuthorizersRequest, options?: RequestOptions): ApiPromise<ListAuthorizersResponse, Authorizers.ListAuthorizersError>`
- **Wire**: `GET /authorizers/`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAuthorizersResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Authorizers.ListAuthorizersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorizers.ListAuthorizersRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pageSize` | `query` | — | `number` | no |
| `marker` | `query` | — | `string` | no |
| `isAscendingOrder` | `query` | — | `boolean` | no |
| `status` | `query` | — | `StatusAwsIoTAuthorizersApi` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusAwsIoTAuthorizersApi` | `statusAwsIoTAuthorizersApiSchema` | `src/models/status-aws-io-tauthorizers-api.ts` |
| `ListAuthorizersResponse` | `listAuthorizersResponseSchema` | `src/models/list-authorizers-response.ts` |

