<!-- Generated file — do not edit; regenerated with the SDK. -->

# CertificateApi — operations

Accessor: `client.certificateApi` · Source: `src/resources/certificate-api.ts` · 2 operations · Request and error types: namespace `CertificateApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### registerCertificate

- **Signature**: `registerCertificate(request: CertificateApi.RegisterCertificateRequest, options?: RequestOptions): ApiPromise<RegisterCertificateResponse, CertificateApi.RegisterCertificateError>`
- **Wire**: `POST /certificate/register`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterCertificateResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `CertificateApi.RegisterCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"error487"` [487] `unknown` · `"error488"` [488] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CertificateApi.RegisterCertificateRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `setAsActive` | `query` | — | `boolean` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `CertificateRegisterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CertificateRegisterRequest` | `certificateRegisterRequestSchema` | `src/models/certificate-register-request.ts` |
| `RegisterCertificateResponse` | `registerCertificateResponseSchema` | `src/models/register-certificate-response.ts` |

### registerCertificateWithoutCa

- **Signature**: `registerCertificateWithoutCa(request: CertificateApi.RegisterCertificateWithoutCaRequest, options?: RequestOptions): ApiPromise<RegisterCertificateWithoutCaResponse, CertificateApi.RegisterCertificateWithoutCaError>`
- **Wire**: `POST /certificate/register-no-ca`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterCertificateWithoutCaResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `CertificateApi.RegisterCertificateWithoutCaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"error487"` [487] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CertificateApi.RegisterCertificateWithoutCaRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `CertificateRegisterNoCaRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CertificateRegisterNoCaRequest` | `certificateRegisterNoCaRequestSchema` | `src/models/certificate-register-no-ca-request.ts` |
| `RegisterCertificateWithoutCaResponse` | `registerCertificateWithoutCaResponseSchema` | `src/models/register-certificate-without-ca-response.ts` |

