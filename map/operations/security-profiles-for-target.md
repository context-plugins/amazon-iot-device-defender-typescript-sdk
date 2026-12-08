<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecurityProfilesForTarget — operations

Accessor: `client.securityProfilesForTarget` · Source: `src/resources/security-profiles-for-target.ts` · 1 operation · Request and error types: namespace `SecurityProfilesForTarget`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listSecurityProfilesForTarget

- **Signature**: `listSecurityProfilesForTarget(request: SecurityProfilesForTarget.ListSecurityProfilesForTargetRequest, options?: RequestOptions): ApiPromise<ListSecurityProfilesForTargetResponse, SecurityProfilesForTarget.ListSecurityProfilesForTargetError>`
- **Wire**: `GET /security-profiles-for-target#securityProfileTargetArn`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSecurityProfilesForTargetResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `SecurityProfilesForTarget.ListSecurityProfilesForTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfilesForTarget.ListSecurityProfilesForTargetRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileTargetArn` | `query` | — | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `recursive` | `query` | — | `boolean` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSecurityProfilesForTargetResponse` | `listSecurityProfilesForTargetResponseSchema` | `src/models/list-security-profiles-for-target-response.ts` |

