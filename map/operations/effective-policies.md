<!-- Generated file — do not edit; regenerated with the SDK. -->

# EffectivePolicies — operations

Accessor: `client.effectivePolicies` · Source: `src/resources/effective-policies.ts` · 1 operation · Request and error types: namespace `EffectivePolicies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getEffectivePolicies

- **Signature**: `getEffectivePolicies(request: EffectivePolicies.GetEffectivePoliciesRequest, options?: RequestOptions): ApiPromise<GetEffectivePoliciesResponse, EffectivePolicies.GetEffectivePoliciesError>`
- **Wire**: `POST /effective-policies`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetEffectivePoliciesResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `EffectivePolicies.GetEffectivePoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EffectivePolicies.GetEffectivePoliciesRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `thingName` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `EffectivePoliciesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EffectivePoliciesRequest` | `effectivePoliciesRequestSchema` | `src/models/effective-policies-request.ts` |
| `GetEffectivePoliciesResponse` | `getEffectivePoliciesResponseSchema` | `src/models/get-effective-policies-response.ts` |

