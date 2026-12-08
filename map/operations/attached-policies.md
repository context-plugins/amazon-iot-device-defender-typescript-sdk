<!-- Generated file — do not edit; regenerated with the SDK. -->

# AttachedPolicies — operations

Accessor: `client.attachedPolicies` · Source: `src/resources/attached-policies.ts` · 1 operation · Request and error types: namespace `AttachedPolicies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listAttachedPolicies

- **Signature**: `listAttachedPolicies(request: AttachedPolicies.ListAttachedPoliciesRequest, options?: RequestOptions): ApiPromise<ListAttachedPoliciesResponse, AttachedPolicies.ListAttachedPoliciesError>`
- **Wire**: `POST /attached-policies/{target}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAttachedPoliciesResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `AttachedPolicies.ListAttachedPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AttachedPolicies.ListAttachedPoliciesRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `target` | `path` | — | `string` | yes |
| `recursive` | `query` | — | `boolean` | no |
| `marker` | `query` | — | `string` | no |
| `pageSize` | `query` | — | `number` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAttachedPoliciesResponse` | `listAttachedPoliciesResponseSchema` | `src/models/list-attached-policies-response.ts` |

