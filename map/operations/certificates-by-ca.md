<!-- Generated file — do not edit; regenerated with the SDK. -->

# CertificatesByCa — operations

Accessor: `client.certificatesByCa` · Source: `src/resources/certificates-by-ca.ts` · 1 operation · Request and error types: namespace `CertificatesByCa`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listCertificatesByCa

- **Signature**: `listCertificatesByCa(request: CertificatesByCa.ListCertificatesByCaRequest, options?: RequestOptions): ApiPromise<ListCertificatesByCaResponse, CertificatesByCa.ListCertificatesByCaError>`
- **Wire**: `GET /certificates-by-ca/{caCertificateId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCertificatesByCaResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `CertificatesByCa.ListCertificatesByCaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CertificatesByCa.ListCertificatesByCaRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `caCertificateId` | `path` | — | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `marker` | `query` | — | `string` | no |
| `isAscendingOrder` | `query` | — | `boolean` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCertificatesByCaResponse` | `listCertificatesByCaResponseSchema` | `src/models/list-certificates-by-ca-response.ts` |

