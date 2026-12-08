<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecurityProfileBehaviors — operations

Accessor: `client.securityProfileBehaviors` · Source: `src/resources/security-profile-behaviors.ts` · 1 operation · Request and error types: namespace `SecurityProfileBehaviors`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### validateSecurityProfileBehaviors

- **Signature**: `validateSecurityProfileBehaviors(request: SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsRequest, options?: RequestOptions): ApiPromise<ValidateSecurityProfileBehaviorsResponse, SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError>`
- **Wire**: `POST /security-profile-behaviors/validate`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ValidateSecurityProfileBehaviorsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `SecurityProfileBehaviorsValidateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SecurityProfileBehaviorsValidateRequest` | `securityProfileBehaviorsValidateRequestSchema` | `src/models/security-profile-behaviors-validate-request.ts` |
| `ValidateSecurityProfileBehaviorsResponse` | `validateSecurityProfileBehaviorsResponseSchema` | `src/models/validate-security-profile-behaviors-response.ts` |

