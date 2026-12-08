<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecurityProfiles — operations

Accessor: `client.securityProfiles` · Source: `src/resources/security-profiles.ts` · 8 operations · Request and error types: namespace `SecurityProfiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachSecurityProfile

- **Signature**: `attachSecurityProfile(request: SecurityProfiles.AttachSecurityProfileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, SecurityProfiles.AttachSecurityProfileError>`
- **Wire**: `PUT /security-profiles/{securityProfileName}/targets#securityProfileTargetArn`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `SecurityProfiles.AttachSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.AttachSecurityProfileRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileName` | `path` | — | `string` | yes |
| `securityProfileTargetArn` | `query` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### createSecurityProfile

- **Signature**: `createSecurityProfile(request: SecurityProfiles.CreateSecurityProfileRequest, options?: RequestOptions): ApiPromise<CreateSecurityProfileResponse, SecurityProfiles.CreateSecurityProfileError>`
- **Wire**: `POST /security-profiles/{securityProfileName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSecurityProfileResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `SecurityProfiles.CreateSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.CreateSecurityProfileRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `SecurityProfilesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SecurityProfilesRequest` | `securityProfilesRequestSchema` | `src/models/security-profiles-request.ts` |
| `CreateSecurityProfileResponse` | `createSecurityProfileResponseSchema` | `src/models/create-security-profile-response.ts` |

### deleteSecurityProfile

- **Signature**: `deleteSecurityProfile(request: SecurityProfiles.DeleteSecurityProfileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, SecurityProfiles.DeleteSecurityProfileError>`
- **Wire**: `DELETE /security-profiles/{securityProfileName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `SecurityProfiles.DeleteSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.DeleteSecurityProfileRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileName` | `path` | — | `string` | yes |
| `expectedVersion` | `query` | — | `number` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### describeSecurityProfile

- **Signature**: `describeSecurityProfile(request: SecurityProfiles.DescribeSecurityProfileRequest, options?: RequestOptions): ApiPromise<DescribeSecurityProfileResponse, SecurityProfiles.DescribeSecurityProfileError>`
- **Wire**: `GET /security-profiles/{securityProfileName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeSecurityProfileResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `SecurityProfiles.DescribeSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.DescribeSecurityProfileRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeSecurityProfileResponse` | `describeSecurityProfileResponseSchema` | `src/models/describe-security-profile-response.ts` |

### detachSecurityProfile

- **Signature**: `detachSecurityProfile(request: SecurityProfiles.DetachSecurityProfileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, SecurityProfiles.DetachSecurityProfileError>`
- **Wire**: `DELETE /security-profiles/{securityProfileName}/targets#securityProfileTargetArn`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `SecurityProfiles.DetachSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.DetachSecurityProfileRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileName` | `path` | — | `string` | yes |
| `securityProfileTargetArn` | `query` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### listSecurityProfiles

- **Signature**: `listSecurityProfiles(request?: SecurityProfiles.ListSecurityProfilesRequest, options?: RequestOptions): ApiPromise<ListSecurityProfilesResponse, SecurityProfiles.ListSecurityProfilesError>`
- **Wire**: `GET /security-profiles`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSecurityProfilesResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `SecurityProfiles.ListSecurityProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.ListSecurityProfilesRequest` (11):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `dimensionName` | `query` | — | `string` | no |
| `metricName` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSecurityProfilesResponse` | `listSecurityProfilesResponseSchema` | `src/models/list-security-profiles-response.ts` |

### listTargetsForSecurityProfile

- **Signature**: `listTargetsForSecurityProfile(request: SecurityProfiles.ListTargetsForSecurityProfileRequest, options?: RequestOptions): ApiPromise<ListTargetsForSecurityProfileResponse, SecurityProfiles.ListTargetsForSecurityProfileError>`
- **Wire**: `GET /security-profiles/{securityProfileName}/targets`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTargetsForSecurityProfileResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `SecurityProfiles.ListTargetsForSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.ListTargetsForSecurityProfileRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileName` | `path` | — | `string` | yes |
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
| `ListTargetsForSecurityProfileResponse` | `listTargetsForSecurityProfileResponseSchema` | `src/models/list-targets-for-security-profile-response.ts` |

### updateSecurityProfile

- **Signature**: `updateSecurityProfile(request: SecurityProfiles.UpdateSecurityProfileRequest, options?: RequestOptions): ApiPromise<UpdateSecurityProfileResponse, SecurityProfiles.UpdateSecurityProfileError>`
- **Wire**: `PATCH /security-profiles/{securityProfileName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSecurityProfileResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `SecurityProfiles.UpdateSecurityProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityProfiles.UpdateSecurityProfileRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `securityProfileName` | `path` | — | `string` | yes |
| `expectedVersion` | `query` | — | `number` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `SecurityProfilesRequestUpdateSecurityProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SecurityProfilesRequestUpdateSecurityProfile` | `securityProfilesRequestUpdateSecurityProfileSchema` | `src/models/security-profiles-request-update-security-profile.ts` |
| `UpdateSecurityProfileResponse` | `updateSecurityProfileResponseSchema` | `src/models/update-security-profile-response.ts` |

