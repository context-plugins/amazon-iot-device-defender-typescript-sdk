<!-- Generated file — do not edit; regenerated with the SDK. -->

# ManagedJobTemplates — operations

Accessor: `client.managedJobTemplates` · Source: `src/resources/managed-job-templates.ts` · 2 operations · Request and error types: namespace `ManagedJobTemplates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeManagedJobTemplate

- **Signature**: `describeManagedJobTemplate(request: ManagedJobTemplates.DescribeManagedJobTemplateRequest, options?: RequestOptions): ApiPromise<DescribeManagedJobTemplateResponse, ManagedJobTemplates.DescribeManagedJobTemplateError>`
- **Wire**: `GET /managed-job-templates/{templateName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeManagedJobTemplateResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ManagedJobTemplates.DescribeManagedJobTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ManagedJobTemplates.DescribeManagedJobTemplateRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `templateName` | `path` | — | `string` | yes |
| `templateVersion` | `query` | — | `string` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeManagedJobTemplateResponse` | `describeManagedJobTemplateResponseSchema` | `src/models/describe-managed-job-template-response.ts` |

### listManagedJobTemplates

- **Signature**: `listManagedJobTemplates(request?: ManagedJobTemplates.ListManagedJobTemplatesRequest, options?: RequestOptions): ApiPromise<ListManagedJobTemplatesResponse, ManagedJobTemplates.ListManagedJobTemplatesError>`
- **Wire**: `GET /managed-job-templates`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListManagedJobTemplatesResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `ManagedJobTemplates.ListManagedJobTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ManagedJobTemplates.ListManagedJobTemplatesRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `templateName` | `query` | — | `string` | no |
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
| `ListManagedJobTemplatesResponse` | `listManagedJobTemplatesResponseSchema` | `src/models/list-managed-job-templates-response.ts` |

