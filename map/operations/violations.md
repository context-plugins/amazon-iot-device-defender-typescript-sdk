<!-- Generated file — do not edit; regenerated with the SDK. -->

# Violations — operations

Accessor: `client.violations` · Source: `src/resources/violations.ts` · 1 operation · Request and error types: namespace `Violations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### putVerificationStateOnViolation

- **Signature**: `putVerificationStateOnViolation(request: Violations.PutVerificationStateOnViolationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Violations.PutVerificationStateOnViolationError>`
- **Wire**: `POST /violations/verification-state/{violationId}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `Violations.PutVerificationStateOnViolationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Violations.PutVerificationStateOnViolationRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `violationId` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `ViolationsVerificationStateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ViolationsVerificationStateRequest` | `violationsVerificationStateRequestSchema` | `src/models/violations-verification-state-request.ts` |

