<!-- Generated file — do not edit; regenerated with the SDK. -->

# Registrationcode — operations

Accessor: `client.registrationcode` · Source: `src/resources/registrationcode.ts` · 2 operations · Request and error types: namespace `Registrationcode`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteRegistrationCode

- **Signature**: `deleteRegistrationCode(request?: Registrationcode.DeleteRegistrationCodeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Registrationcode.DeleteRegistrationCodeError>`
- **Wire**: `DELETE /registrationcode`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Registrationcode.DeleteRegistrationCodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registrationcode.DeleteRegistrationCodeRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### getRegistrationCode

- **Signature**: `getRegistrationCode(request?: Registrationcode.GetRegistrationCodeRequest, options?: RequestOptions): ApiPromise<GetRegistrationCodeResponse, Registrationcode.GetRegistrationCodeError>`
- **Wire**: `GET /registrationcode`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRegistrationCodeResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Registrationcode.GetRegistrationCodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registrationcode.GetRegistrationCodeRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRegistrationCodeResponse` | `getRegistrationCodeResponseSchema` | `src/models/get-registration-code-response.ts` |

