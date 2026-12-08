<!-- Generated file — do not edit; regenerated with the SDK. -->

# CertificatesOutGoing — operations

Accessor: `client.certificatesOutGoing` · Source: `src/resources/certificates-out-going.ts` · 1 operation · Request and error types: namespace `CertificatesOutGoing`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listOutgoingCertificates

- **Signature**: `listOutgoingCertificates(request?: CertificatesOutGoing.ListOutgoingCertificatesRequest, options?: RequestOptions): ApiPromise<ListOutgoingCertificatesResponse, CertificatesOutGoing.ListOutgoingCertificatesError>`
- **Wire**: `GET /certificates-out-going`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListOutgoingCertificatesResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `CertificatesOutGoing.ListOutgoingCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CertificatesOutGoing.ListOutgoingCertificatesRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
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
| `ListOutgoingCertificatesResponse` | `listOutgoingCertificatesResponseSchema` | `src/models/list-outgoing-certificates-response.ts` |

