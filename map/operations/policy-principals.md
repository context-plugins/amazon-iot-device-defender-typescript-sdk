<!-- Generated file — do not edit; regenerated with the SDK. -->

# PolicyPrincipals — operations

Accessor: `client.policyPrincipals` · Source: `src/resources/policy-principals.ts` · 1 operation · Request and error types: namespace `PolicyPrincipals`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listPolicyPrincipals

- **Signature**: `listPolicyPrincipals(request: PolicyPrincipals.ListPolicyPrincipalsRequest, options?: RequestOptions): ApiPromise<ListPolicyPrincipalsResponse, PolicyPrincipals.ListPolicyPrincipalsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /policy-principals#x-amzn-iot-policy`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPolicyPrincipalsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `PolicyPrincipals.ListPolicyPrincipalsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyPrincipals.ListPolicyPrincipalsRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `marker` | `query` | — | `string` | no |
| `pageSize` | `query` | — | `number` | no |
| `isAscendingOrder` | `query` | — | `boolean` | no |
| `xAmznIotPolicy` | `header` | `x-amzn-iot-policy` | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPolicyPrincipalsResponse` | `listPolicyPrincipalsResponseSchema` | `src/models/list-policy-principals-response.ts` |

