<!-- Generated file — do not edit; regenerated with the SDK. -->

# ViolationEvents — operations

Accessor: `client.violationEvents` · Source: `src/resources/violation-events.ts` · 1 operation · Request and error types: namespace `ViolationEvents`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listViolationEvents

- **Signature**: `listViolationEvents(request: ViolationEvents.ListViolationEventsRequest, options?: RequestOptions): ApiPromise<ListViolationEventsResponse, ViolationEvents.ListViolationEventsError>`
- **Wire**: `GET /violation-events#startTime&endTime`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListViolationEventsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ViolationEvents.ListViolationEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ViolationEvents.ListViolationEventsRequest` (16):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `startTime` | `query` | — | `Date` (date-time) | yes |
| `endTime` | `query` | — | `Date` (date-time) | yes |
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
| `ListViolationEventsResponse` | `listViolationEventsResponseSchema` | `src/models/list-violation-events-response.ts` |

