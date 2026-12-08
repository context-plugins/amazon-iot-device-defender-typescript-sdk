<!-- Generated file — do not edit; regenerated with the SDK. -->

# ActiveViolations — operations

Accessor: `client.activeViolations` · Source: `src/resources/active-violations.ts` · 1 operation · Request and error types: namespace `ActiveViolations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listActiveViolations

- **Signature**: `listActiveViolations(request?: ActiveViolations.ListActiveViolationsRequest, options?: RequestOptions): ApiPromise<ListActiveViolationsResponse, ActiveViolations.ListActiveViolationsError>`
- **Wire**: `GET /active-violations`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListActiveViolationsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ActiveViolations.ListActiveViolationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ActiveViolations.ListActiveViolationsRequest` (14):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `query` | — | `string` | no |
| `securityProfileName` | `query` | — | `string` | no |
| `behaviorCriteriaType` | `query` | — | `BehaviorCriteriaType` | no |
| `listSuppressedAlerts` | `query` | — | `boolean` | no |
| `verificationState` | `query` | — | `VerificationState` | no |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BehaviorCriteriaType` | `behaviorCriteriaTypeSchema` | `src/models/behavior-criteria-type.ts` |
| `VerificationState` | `verificationStateSchema` | `src/models/verification-state.ts` |
| `ListActiveViolationsResponse` | `listActiveViolationsResponseSchema` | `src/models/list-active-violations-response.ts` |

