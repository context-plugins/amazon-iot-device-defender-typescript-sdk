<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransferCertificate — operations

Accessor: `client.transferCertificate` · Source: `src/resources/transfer-certificate.ts` · 1 operation · Request and error types: namespace `TransferCertificate`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### transferCertificate

- **Signature**: `transferCertificate(request: TransferCertificate.TransferCertificateRequest, options?: RequestOptions): ApiPromise<TransferCertificateResponse, TransferCertificate.TransferCertificateError>`
- **Wire**: `PATCH /transfer-certificate/{certificateId}#targetAwsAccount`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TransferCertificateResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `TransferCertificate.TransferCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"error487"` [487] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TransferCertificate.TransferCertificateRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `certificateId` | `path` | — | `string` | yes |
| `targetAwsAccount` | `query` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `TransferCertificateTargetAwsAccountRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TransferCertificateTargetAwsAccountRequest` | `transferCertificateTargetAwsAccountRequestSchema` | `src/models/transfer-certificate-target-aws-account-request.ts` |
| `TransferCertificateResponse` | `transferCertificateResponseSchema` | `src/models/transfer-certificate-response.ts` |

