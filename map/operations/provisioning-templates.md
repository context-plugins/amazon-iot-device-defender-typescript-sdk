<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProvisioningTemplates — operations

Accessor: `client.provisioningTemplates` · Source: `src/resources/provisioning-templates.ts` · 10 operations · Request and error types: namespace `ProvisioningTemplates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProvisioningClaim

- **Signature**: `createProvisioningClaim(request: ProvisioningTemplates.CreateProvisioningClaimRequest, options?: RequestOptions): ApiPromise<CreateProvisioningClaimResponse, ProvisioningTemplates.CreateProvisioningClaimError>`
- **Wire**: `POST /provisioning-templates/{templateName}/provisioning-claim`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProvisioningClaimResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ProvisioningTemplates.CreateProvisioningClaimError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.CreateProvisioningClaimRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `templateName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateProvisioningClaimResponse` | `createProvisioningClaimResponseSchema` | `src/models/create-provisioning-claim-response.ts` |

### createProvisioningTemplate

- **Signature**: `createProvisioningTemplate(request: ProvisioningTemplates.CreateProvisioningTemplateRequest, options?: RequestOptions): ApiPromise<CreateProvisioningTemplateResponse, ProvisioningTemplates.CreateProvisioningTemplateError>`
- **Wire**: `POST /provisioning-templates`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProvisioningTemplateResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ProvisioningTemplates.CreateProvisioningTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.CreateProvisioningTemplateRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `ProvisioningTemplatesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProvisioningTemplatesRequest` | `provisioningTemplatesRequestSchema` | `src/models/provisioning-templates-request.ts` |
| `CreateProvisioningTemplateResponse` | `createProvisioningTemplateResponseSchema` | `src/models/create-provisioning-template-response.ts` |

### createProvisioningTemplateVersion

- **Signature**: `createProvisioningTemplateVersion(request: ProvisioningTemplates.CreateProvisioningTemplateVersionRequest, options?: RequestOptions): ApiPromise<CreateProvisioningTemplateVersionResponse, ProvisioningTemplates.CreateProvisioningTemplateVersionError>`
- **Wire**: `POST /provisioning-templates/{templateName}/versions`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProvisioningTemplateVersionResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ProvisioningTemplates.CreateProvisioningTemplateVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.CreateProvisioningTemplateVersionRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `templateName` | `path` | — | `string` | yes |
| `setAsDefault` | `query` | — | `boolean` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `ProvisioningTemplatesVersionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProvisioningTemplatesVersionsRequest` | `provisioningTemplatesVersionsRequestSchema` | `src/models/provisioning-templates-versions-request.ts` |
| `CreateProvisioningTemplateVersionResponse` | `createProvisioningTemplateVersionResponseSchema` | `src/models/create-provisioning-template-version-response.ts` |

### deleteProvisioningTemplate

- **Signature**: `deleteProvisioningTemplate(request: ProvisioningTemplates.DeleteProvisioningTemplateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ProvisioningTemplates.DeleteProvisioningTemplateError>`
- **Wire**: `DELETE /provisioning-templates/{templateName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ProvisioningTemplates.DeleteProvisioningTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.DeleteProvisioningTemplateRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `templateName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### deleteProvisioningTemplateVersion

- **Signature**: `deleteProvisioningTemplateVersion(request: ProvisioningTemplates.DeleteProvisioningTemplateVersionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ProvisioningTemplates.DeleteProvisioningTemplateVersionError>`
- **Wire**: `DELETE /provisioning-templates/{templateName}/versions/{versionId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ProvisioningTemplates.DeleteProvisioningTemplateVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.DeleteProvisioningTemplateVersionRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `templateName` | `path` | — | `string` | yes |
| `versionId` | `path` | — | `number` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### describeProvisioningTemplate

- **Signature**: `describeProvisioningTemplate(request: ProvisioningTemplates.DescribeProvisioningTemplateRequest, options?: RequestOptions): ApiPromise<DescribeProvisioningTemplateResponse, ProvisioningTemplates.DescribeProvisioningTemplateError>`
- **Wire**: `GET /provisioning-templates/{templateName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeProvisioningTemplateResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ProvisioningTemplates.DescribeProvisioningTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.DescribeProvisioningTemplateRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `templateName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeProvisioningTemplateResponse` | `describeProvisioningTemplateResponseSchema` | `src/models/describe-provisioning-template-response.ts` |

### describeProvisioningTemplateVersion

- **Signature**: `describeProvisioningTemplateVersion(request: ProvisioningTemplates.DescribeProvisioningTemplateVersionRequest, options?: RequestOptions): ApiPromise<DescribeProvisioningTemplateVersionResponse, ProvisioningTemplates.DescribeProvisioningTemplateVersionError>`
- **Wire**: `GET /provisioning-templates/{templateName}/versions/{versionId}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeProvisioningTemplateVersionResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ProvisioningTemplates.DescribeProvisioningTemplateVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.DescribeProvisioningTemplateVersionRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `templateName` | `path` | — | `string` | yes |
| `versionId` | `path` | — | `number` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeProvisioningTemplateVersionResponse` | `describeProvisioningTemplateVersionResponseSchema` | `src/models/describe-provisioning-template-version-response.ts` |

### listProvisioningTemplateVersions

- **Signature**: `listProvisioningTemplateVersions(request: ProvisioningTemplates.ListProvisioningTemplateVersionsRequest, options?: RequestOptions): ApiPromise<ListProvisioningTemplateVersionsResponse, ProvisioningTemplates.ListProvisioningTemplateVersionsError>`
- **Wire**: `GET /provisioning-templates/{templateName}/versions`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProvisioningTemplateVersionsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ProvisioningTemplates.ListProvisioningTemplateVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.ListProvisioningTemplateVersionsRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `templateName` | `path` | — | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProvisioningTemplateVersionsResponse` | `listProvisioningTemplateVersionsResponseSchema` | `src/models/list-provisioning-template-versions-response.ts` |

### listProvisioningTemplates

- **Signature**: `listProvisioningTemplates(request?: ProvisioningTemplates.ListProvisioningTemplatesRequest, options?: RequestOptions): ApiPromise<ListProvisioningTemplatesResponse, ProvisioningTemplates.ListProvisioningTemplatesError>`
- **Wire**: `GET /provisioning-templates`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProvisioningTemplatesResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ProvisioningTemplates.ListProvisioningTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.ListProvisioningTemplatesRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProvisioningTemplatesResponse` | `listProvisioningTemplatesResponseSchema` | `src/models/list-provisioning-templates-response.ts` |

### updateProvisioningTemplate

- **Signature**: `updateProvisioningTemplate(request: ProvisioningTemplates.UpdateProvisioningTemplateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ProvisioningTemplates.UpdateProvisioningTemplateError>`
- **Wire**: `PATCH /provisioning-templates/{templateName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ProvisioningTemplates.UpdateProvisioningTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisioningTemplates.UpdateProvisioningTemplateRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `templateName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `ProvisioningTemplatesRequestUpdateProvisioningTemplate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProvisioningTemplatesRequestUpdateProvisioningTemplate` | `provisioningTemplatesRequestUpdateProvisioningTemplateSchema` | `src/models/provisioning-templates-request-update-provisioning-template.ts` |

