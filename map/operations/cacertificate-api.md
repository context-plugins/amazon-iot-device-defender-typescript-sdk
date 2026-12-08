<!-- Generated file — do not edit; regenerated with the SDK. -->

# CacertificateApi — operations

Accessor: `client.cacertificateApi` · Source: `src/resources/cacertificate-api.ts` · 4 operations · Request and error types: namespace `CacertificateApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteCaCertificate

- **Signature**: `deleteCaCertificate(request: CacertificateApi.DeleteCaCertificateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CacertificateApi.DeleteCaCertificateError>`
- **Wire**: `DELETE /cacertificate/{caCertificateId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `CacertificateApi.DeleteCaCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CacertificateApi.DeleteCaCertificateRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `caCertificateId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### describeCaCertificate

- **Signature**: `describeCaCertificate(request: CacertificateApi.DescribeCaCertificateRequest, options?: RequestOptions): ApiPromise<DescribeCaCertificateResponse, CacertificateApi.DescribeCaCertificateError>`
- **Wire**: `GET /cacertificate/{caCertificateId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeCaCertificateResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `CacertificateApi.DescribeCaCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CacertificateApi.DescribeCaCertificateRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `caCertificateId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeCaCertificateResponse` | `describeCaCertificateResponseSchema` | `src/models/describe-ca-certificate-response.ts` |

### registerCaCertificate

- **Signature**: `registerCaCertificate(request: CacertificateApi.RegisterCaCertificateRequest, options?: RequestOptions): ApiPromise<RegisterCaCertificateResponse, CacertificateApi.RegisterCaCertificateError>`
- **Wire**: `POST /cacertificate`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterCaCertificateResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `CacertificateApi.RegisterCaCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"error487"` [487] `unknown` · `"error488"` [488] `unknown` · `"error489"` [489] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CacertificateApi.RegisterCaCertificateRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `setAsActive` | `query` | — | `boolean` | no |
| `allowAutoRegistration` | `query` | — | `boolean` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `CacertificateRequestRegisterCaCertificate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CacertificateRequestRegisterCaCertificate` | `cacertificateRequestRegisterCaCertificateSchema` | `src/models/cacertificate-request-register-ca-certificate.ts` |
| `RegisterCaCertificateResponse` | `registerCaCertificateResponseSchema` | `src/models/register-ca-certificate-response.ts` |

### updateCaCertificate

- **Signature**: `updateCaCertificate(request: CacertificateApi.UpdateCaCertificateRequest, options?: RequestOptions): ApiPromise<undefined, CacertificateApi.UpdateCaCertificateError>`
- **Wire**: `PUT /cacertificate/{caCertificateId}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `CacertificateApi.UpdateCaCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CacertificateApi.UpdateCaCertificateRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `caCertificateId` | `path` | — | `string` | yes |
| `newStatus` | `query` | — | `CaCertificateStatus` | no |
| `newAutoRegistrationStatus` | `query` | — | `AutoRegistrationStatus` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `CacertificateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CaCertificateStatus` | `caCertificateStatusSchema` | `src/models/ca-certificate-status.ts` |
| `AutoRegistrationStatus` | `autoRegistrationStatusSchema` | `src/models/auto-registration-status.ts` |
| `CacertificateRequest` | `cacertificateRequestSchema` | `src/models/cacertificate-request.ts` |

