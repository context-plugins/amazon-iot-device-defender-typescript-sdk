<!-- Generated file — do not edit; regenerated with the SDK. -->

# DomainConfigurations — operations

Accessor: `client.domainConfigurations` · Source: `src/resources/domain-configurations.ts` · 5 operations · Request and error types: namespace `DomainConfigurations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-device-defender`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDomainConfiguration

- **Signature**: `createDomainConfiguration(request: DomainConfigurations.CreateDomainConfigurationRequest, options?: RequestOptions): ApiPromise<CreateDomainConfigurationResponse, DomainConfigurations.CreateDomainConfigurationError>`
- **Wire**: `POST /domainConfigurations/{domainConfigurationName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDomainConfigurationResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `DomainConfigurations.CreateDomainConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"error487"` [487] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainConfigurations.CreateDomainConfigurationRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainConfigurationName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `DomainConfigurationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainConfigurationsRequest` | `domainConfigurationsRequestSchema` | `src/models/domain-configurations-request.ts` |
| `CreateDomainConfigurationResponse` | `createDomainConfigurationResponseSchema` | `src/models/create-domain-configuration-response.ts` |

### deleteDomainConfiguration

- **Signature**: `deleteDomainConfiguration(request: DomainConfigurations.DeleteDomainConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, DomainConfigurations.DeleteDomainConfigurationError>`
- **Wire**: `DELETE /domainConfigurations/{domainConfigurationName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `DomainConfigurations.DeleteDomainConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainConfigurations.DeleteDomainConfigurationRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainConfigurationName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

### describeDomainConfiguration

- **Signature**: `describeDomainConfiguration(request: DomainConfigurations.DescribeDomainConfigurationRequest, options?: RequestOptions): ApiPromise<DescribeDomainConfigurationResponse, DomainConfigurations.DescribeDomainConfigurationError>`
- **Wire**: `GET /domainConfigurations/{domainConfigurationName}`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDomainConfigurationResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `DomainConfigurations.DescribeDomainConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainConfigurations.DescribeDomainConfigurationRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainConfigurationName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDomainConfigurationResponse` | `describeDomainConfigurationResponseSchema` | `src/models/describe-domain-configuration-response.ts` |

### listDomainConfigurations

- **Signature**: `listDomainConfigurations(request?: DomainConfigurations.ListDomainConfigurationsRequest, options?: RequestOptions): ApiPromise<ListDomainConfigurationsResponse, DomainConfigurations.ListDomainConfigurationsError>`
- **Wire**: `GET /domainConfigurations`
- **Auth**: `hmac`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDomainConfigurationsResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `DomainConfigurations.ListDomainConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainConfigurations.ListDomainConfigurationsRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `marker` | `query` | — | `string` | no |
| `pageSize` | `query` | — | `number` | no |
| `serviceType` | `query` | — | `ServiceType` | no |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ServiceType` | `serviceTypeSchema` | `src/models/service-type.ts` |
| `ListDomainConfigurationsResponse` | `listDomainConfigurationsResponseSchema` | `src/models/list-domain-configurations-response.ts` |

### updateDomainConfiguration

- **Signature**: `updateDomainConfiguration(request: DomainConfigurations.UpdateDomainConfigurationRequest, options?: RequestOptions): ApiPromise<UpdateDomainConfigurationResponse, DomainConfigurations.UpdateDomainConfigurationError>`
- **Wire**: `PUT /domainConfigurations/{domainConfigurationName}`
- **Auth**: `hmac`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDomainConfigurationResponse`
- **Error**: `AmazonIotDeviceDefenderError` with `kind: "api"`, an instance of `DomainConfigurations.UpdateDomainConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error480"` [480] `unknown` · `"error481"` [481] `unknown` · `"error482"` [482] `unknown` · `"error483"` [483] `unknown` · `"error484"` [484] `unknown` · `"error485"` [485] `unknown` · `"error486"` [486] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DomainConfigurations.UpdateDomainConfigurationRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainConfigurationName` | `path` | — | `string` | yes |
| `xAmzContentSha256` | `header` | `X-Amz-Content-Sha256` | `string` | no |
| `xAmzDate` | `header` | `X-Amz-Date` | `string` | no |
| `xAmzAlgorithm` | `header` | `X-Amz-Algorithm` | `string` | no |
| `xAmzCredential` | `header` | `X-Amz-Credential` | `string` | no |
| `xAmzSecurityToken` | `header` | `X-Amz-Security-Token` | `string` | no |
| `xAmzSignature` | `header` | `X-Amz-Signature` | `string` | no |
| `xAmzSignedHeaders` | `header` | `X-Amz-SignedHeaders` | `string` | no |
| `body` | `body` | — | `DomainConfigurationsRequestUpdateDomainConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainConfigurationsRequestUpdateDomainConfiguration` | `domainConfigurationsRequestUpdateDomainConfigurationSchema` | `src/models/domain-configurations-request-update-domain-configuration.ts` |
| `UpdateDomainConfigurationResponse` | `updateDomainConfigurationResponseSchema` | `src/models/update-domain-configuration-response.ts` |

