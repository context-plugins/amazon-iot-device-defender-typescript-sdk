# Reference

> Source: [AmazonIotDeviceDefenderClient](src/client.ts)

## AcceptCertificateTransfer

> Source: [AcceptCertificateTransfer](src/resources/accept-certificate-transfer.ts)

<details>
<summary><code>acceptCertificateTransfer(request: AcceptCertificateTransfer.AcceptCertificateTransferRequest, options?: RequestOptions): ApiPromise&lt;undefined, AcceptCertificateTransfer.AcceptCertificateTransferError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts a pending certificate transfer. The default state of the certificate is INACTIVE.

To check for pending certificate transfers, call ListCertificates to enumerate your certificates.

Requires permission to access the AcceptCertificateTransfer action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.acceptCertificateTransfer.acceptCertificateTransfer({ certificateId: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type AcceptCertificateTransfer.AcceptCertificateTransferError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.acceptCertificateTransfer
  .acceptCertificateTransfer({ certificateId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>certificateId</code> | <code>string</code> | The ID of the certificate. (The last part of the certificate ARN contains the certificate ID.) |
| <code>setAsActive?</code> | <code>boolean</code> | Specifies whether the certificate is active. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.acceptCertificateTransfer.acceptCertificateTransfer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AcceptCertificateTransfer.AcceptCertificateTransferError](src/resources/accept-certificate-transfer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.acceptCertificateTransfer.acceptCertificateTransfer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AcceptCertificateTransfer.AcceptCertificateTransferError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ActiveViolations

> Source: [ActiveViolations](src/resources/active-violations.ts)

<details>
<summary><code>listActiveViolations(request?: ActiveViolations.ListActiveViolationsRequest, options?: RequestOptions): ApiPromise&lt;ListActiveViolationsResponse, ActiveViolations.ListActiveViolationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the active violations for a given Device Defender security profile.

Requires permission to access the ListActiveViolations action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.activeViolations.listActiveViolations();
  // TODO: Handle 'response' of type ListActiveViolationsResponse
} catch (err) {
  // TODO: Handle 'err' of type ActiveViolations.ListActiveViolationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.activeViolations.listActiveViolations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListActiveViolationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName?</code> | <code>string</code> | The name of the thing whose active violations are listed. |
| <code>securityProfileName?</code> | <code>string</code> | The name of the Device Defender security profile for which violations are listed. |
| <code>behaviorCriteriaType?</code> | <code>[BehaviorCriteriaType](src/models/behavior-criteria-type.ts)</code> | The criteria for a behavior. |
| <code>listSuppressedAlerts?</code> | <code>boolean</code> | A list of all suppressed alerts. |
| <code>verificationState?</code> | <code>[VerificationState](src/models/verification-state.ts)</code> | The verification state of the violation (detect alarm). |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.activeViolations.listActiveViolations(request)`

- **OnSuccess**: <code>[ListActiveViolationsResponse](src/models/list-active-violations-response.ts)</code>
- **OnError**: throws <code>[ActiveViolations.ListActiveViolationsError](src/resources/active-violations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.activeViolations.listActiveViolations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListActiveViolationsResponse, ActiveViolations.ListActiveViolationsError&gt;</code>, with `result.value` of type <code>[ListActiveViolationsResponse](src/models/list-active-violations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AttachedPolicies

> Source: [AttachedPolicies](src/resources/attached-policies.ts)

<details>
<summary><code>listAttachedPolicies(request: AttachedPolicies.ListAttachedPoliciesRequest, options?: RequestOptions): ApiPromise&lt;ListAttachedPoliciesResponse, AttachedPolicies.ListAttachedPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the policies attached to the specified thing group.

Requires permission to access the ListAttachedPolicies action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.attachedPolicies.listAttachedPolicies({ target: "some example string" });
  // TODO: Handle 'response' of type ListAttachedPoliciesResponse
} catch (err) {
  // TODO: Handle 'err' of type AttachedPolicies.ListAttachedPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.attachedPolicies
  .listAttachedPolicies({ target: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAttachedPoliciesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>target</code> | <code>string</code> | The group or principal for which the policies will be listed. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>). |
| <code>recursive?</code> | <code>boolean</code> | When true, recursively list attached policies. |
| <code>marker?</code> | <code>string</code> | The token to retrieve the next set of results. |
| <code>pageSize?</code> | <code>number</code> | The maximum number of results to be returned per request. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.attachedPolicies.listAttachedPolicies(request)`

- **OnSuccess**: <code>[ListAttachedPoliciesResponse](src/models/list-attached-policies-response.ts)</code>
- **OnError**: throws <code>[AttachedPolicies.ListAttachedPoliciesError](src/resources/attached-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.attachedPolicies.listAttachedPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAttachedPoliciesResponse, AttachedPolicies.ListAttachedPoliciesError&gt;</code>, with `result.value` of type <code>[ListAttachedPoliciesResponse](src/models/list-attached-policies-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Audit

> Source: [Audit](src/resources/audit.ts)

<details>
<summary><code>cancelAuditMitigationActionsTask(request: Audit.CancelAuditMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Audit.CancelAuditMitigationActionsTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a mitigation action task that is in progress. If the task is not in progress, an InvalidRequestException occurs.

Requires permission to access the CancelAuditMitigationActionsTask action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.cancelAuditMitigationActionsTask({ taskId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Audit.CancelAuditMitigationActionsTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .cancelAuditMitigationActionsTask({ taskId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | The unique identifier for the task that you want to cancel. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.cancelAuditMitigationActionsTask(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Audit.CancelAuditMitigationActionsTaskError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.cancelAuditMitigationActionsTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Audit.CancelAuditMitigationActionsTaskError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelAuditTask(request: Audit.CancelAuditTaskRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Audit.CancelAuditTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels an audit that is in progress. The audit can be either scheduled or on demand. If the audit isn't in progress, an "InvalidRequestException" occurs.

Requires permission to access the CancelAuditTask action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.cancelAuditTask({ taskId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Audit.CancelAuditTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit.cancelAuditTask({ taskId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | The ID of the audit you want to cancel. You can only cancel an audit that is "IN_PROGRESS". |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.cancelAuditTask(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Audit.CancelAuditTaskError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.cancelAuditTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Audit.CancelAuditTaskError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAuditSuppression(request: Audit.CreateAuditSuppressionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Audit.CreateAuditSuppressionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Device Defender audit suppression.

Requires permission to access the CreateAuditSuppression action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.createAuditSuppression({
    body: {
      checkName: "some example string",
      resourceIdentifier: {},
      clientRequestToken: "some example string",
    },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Audit.CreateAuditSuppressionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .createAuditSuppression({
    body: {
      checkName: "some example string",
      resourceIdentifier: {},
      clientRequestToken: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuditSuppressionsCreateRequest](src/models/audit-suppressions-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.createAuditSuppression(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Audit.CreateAuditSuppressionError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.createAuditSuppression(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Audit.CreateAuditSuppressionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createScheduledAudit(request: Audit.CreateScheduledAuditRequest, options?: RequestOptions): ApiPromise&lt;CreateScheduledAuditResponse, Audit.CreateScheduledAuditError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a scheduled audit that is run at a specified time interval.

Requires permission to access the CreateScheduledAudit action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.createScheduledAudit({
    scheduledAuditName: "some example string",
    body: { frequency: Frequency.Daily, targetCheckNames: ["some example string"] },
  });
  // TODO: Handle 'response' of type CreateScheduledAuditResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.CreateScheduledAuditError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .createScheduledAudit({
    scheduledAuditName: "some example string",
    body: { frequency: Frequency.Daily, targetCheckNames: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateScheduledAuditResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>scheduledAuditName</code> | <code>string</code> | The name you want to give to the scheduled audit. (Max. 128 chars) |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuditScheduledauditsRequest](src/models/audit-scheduledaudits-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.createScheduledAudit(request)`

- **OnSuccess**: <code>[CreateScheduledAuditResponse](src/models/create-scheduled-audit-response.ts)</code>
- **OnError**: throws <code>[Audit.CreateScheduledAuditError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.createScheduledAudit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateScheduledAuditResponse, Audit.CreateScheduledAuditError&gt;</code>, with `result.value` of type <code>[CreateScheduledAuditResponse](src/models/create-scheduled-audit-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAccountAuditConfiguration(request?: Audit.DeleteAccountAuditConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Audit.DeleteAccountAuditConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restores the default settings for Device Defender audits for this account. Any configuration data you entered is deleted and all audit checks are reset to disabled.

Requires permission to access the DeleteAccountAuditConfiguration action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.deleteAccountAuditConfiguration();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Audit.DeleteAccountAuditConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit.deleteAccountAuditConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>deleteScheduledAudits?</code> | <code>boolean</code> | If true, all scheduled audits are deleted. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.deleteAccountAuditConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Audit.DeleteAccountAuditConfigurationError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.deleteAccountAuditConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Audit.DeleteAccountAuditConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAuditSuppression(request: Audit.DeleteAuditSuppressionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Audit.DeleteAuditSuppressionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Device Defender audit suppression.

Requires permission to access the DeleteAuditSuppression action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.deleteAuditSuppression({
    body: { checkName: "some example string", resourceIdentifier: {} },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Audit.DeleteAuditSuppressionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .deleteAuditSuppression({ body: { checkName: "some example string", resourceIdentifier: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuditSuppressionsDeleteRequest](src/models/audit-suppressions-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.deleteAuditSuppression(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Audit.DeleteAuditSuppressionError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.deleteAuditSuppression(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Audit.DeleteAuditSuppressionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteScheduledAudit(request: Audit.DeleteScheduledAuditRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Audit.DeleteScheduledAuditError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a scheduled audit.

Requires permission to access the DeleteScheduledAudit action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.deleteScheduledAudit({ scheduledAuditName: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Audit.DeleteScheduledAuditError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .deleteScheduledAudit({ scheduledAuditName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>scheduledAuditName</code> | <code>string</code> | The name of the scheduled audit you want to delete. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.deleteScheduledAudit(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Audit.DeleteScheduledAuditError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.deleteScheduledAudit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Audit.DeleteScheduledAuditError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccountAuditConfiguration(request?: Audit.DescribeAccountAuditConfigurationRequest, options?: RequestOptions): ApiPromise&lt;DescribeAccountAuditConfigurationResponse, Audit.DescribeAccountAuditConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the Device Defender audit settings for this account. Settings include how audit notifications are sent and which audit checks are enabled or disabled.

Requires permission to access the DescribeAccountAuditConfiguration action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.describeAccountAuditConfiguration();
  // TODO: Handle 'response' of type DescribeAccountAuditConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.DescribeAccountAuditConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit.describeAccountAuditConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAccountAuditConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.describeAccountAuditConfiguration(request)`

- **OnSuccess**: <code>[DescribeAccountAuditConfigurationResponse](src/models/describe-account-audit-configuration-response.ts)</code>
- **OnError**: throws <code>[Audit.DescribeAccountAuditConfigurationError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.describeAccountAuditConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAccountAuditConfigurationResponse, Audit.DescribeAccountAuditConfigurationError&gt;</code>, with `result.value` of type <code>[DescribeAccountAuditConfigurationResponse](src/models/describe-account-audit-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAuditFinding(request: Audit.DescribeAuditFindingRequest, options?: RequestOptions): ApiPromise&lt;DescribeAuditFindingResponse, Audit.DescribeAuditFindingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a single audit finding. Properties include the reason for noncompliance, the severity of the issue, and the start time when the audit that returned the finding.

Requires permission to access the DescribeAuditFinding action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.describeAuditFinding({ findingId: "some example string" });
  // TODO: Handle 'response' of type DescribeAuditFindingResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.DescribeAuditFindingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit.describeAuditFinding({ findingId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAuditFindingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>findingId</code> | <code>string</code> | A unique identifier for a single audit finding. You can use this identifier to apply mitigation actions to the finding. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.describeAuditFinding(request)`

- **OnSuccess**: <code>[DescribeAuditFindingResponse](src/models/describe-audit-finding-response.ts)</code>
- **OnError**: throws <code>[Audit.DescribeAuditFindingError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.describeAuditFinding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAuditFindingResponse, Audit.DescribeAuditFindingError&gt;</code>, with `result.value` of type <code>[DescribeAuditFindingResponse](src/models/describe-audit-finding-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAuditMitigationActionsTask(request: Audit.DescribeAuditMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise&lt;DescribeAuditMitigationActionsTaskResponse, Audit.DescribeAuditMitigationActionsTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about an audit mitigation task that is used to apply mitigation actions to a set of audit findings. Properties include the actions being applied, the audit checks to which they're being applied, the task status, and aggregated task statistics.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.describeAuditMitigationActionsTask({ taskId: "some example string" });
  // TODO: Handle 'response' of type DescribeAuditMitigationActionsTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.DescribeAuditMitigationActionsTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .describeAuditMitigationActionsTask({ taskId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAuditMitigationActionsTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | The unique identifier for the audit mitigation task. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.describeAuditMitigationActionsTask(request)`

- **OnSuccess**: <code>[DescribeAuditMitigationActionsTaskResponse](src/models/describe-audit-mitigation-actions-task-response.ts)</code>
- **OnError**: throws <code>[Audit.DescribeAuditMitigationActionsTaskError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.describeAuditMitigationActionsTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAuditMitigationActionsTaskResponse, Audit.DescribeAuditMitigationActionsTaskError&gt;</code>, with `result.value` of type <code>[DescribeAuditMitigationActionsTaskResponse](src/models/describe-audit-mitigation-actions-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAuditSuppression(request: Audit.DescribeAuditSuppressionRequest, options?: RequestOptions): ApiPromise&lt;DescribeAuditSuppressionResponse, Audit.DescribeAuditSuppressionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a Device Defender audit suppression.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.describeAuditSuppression({
    body: { checkName: "some example string", resourceIdentifier: {} },
  });
  // TODO: Handle 'response' of type DescribeAuditSuppressionResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.DescribeAuditSuppressionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .describeAuditSuppression({ body: { checkName: "some example string", resourceIdentifier: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAuditSuppressionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuditSuppressionsDescribeRequest](src/models/audit-suppressions-describe-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.describeAuditSuppression(request)`

- **OnSuccess**: <code>[DescribeAuditSuppressionResponse](src/models/describe-audit-suppression-response.ts)</code>
- **OnError**: throws <code>[Audit.DescribeAuditSuppressionError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.describeAuditSuppression(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAuditSuppressionResponse, Audit.DescribeAuditSuppressionError&gt;</code>, with `result.value` of type <code>[DescribeAuditSuppressionResponse](src/models/describe-audit-suppression-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAuditTask(request: Audit.DescribeAuditTaskRequest, options?: RequestOptions): ApiPromise&lt;DescribeAuditTaskResponse, Audit.DescribeAuditTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a Device Defender audit.

Requires permission to access the DescribeAuditTask action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.describeAuditTask({ taskId: "some example string" });
  // TODO: Handle 'response' of type DescribeAuditTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.DescribeAuditTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit.describeAuditTask({ taskId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAuditTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | The ID of the audit whose information you want to get. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.describeAuditTask(request)`

- **OnSuccess**: <code>[DescribeAuditTaskResponse](src/models/describe-audit-task-response.ts)</code>
- **OnError**: throws <code>[Audit.DescribeAuditTaskError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.describeAuditTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAuditTaskResponse, Audit.DescribeAuditTaskError&gt;</code>, with `result.value` of type <code>[DescribeAuditTaskResponse](src/models/describe-audit-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeScheduledAudit(request: Audit.DescribeScheduledAuditRequest, options?: RequestOptions): ApiPromise&lt;DescribeScheduledAuditResponse, Audit.DescribeScheduledAuditError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a scheduled audit.

Requires permission to access the DescribeScheduledAudit action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.describeScheduledAudit({ scheduledAuditName: "some example string" });
  // TODO: Handle 'response' of type DescribeScheduledAuditResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.DescribeScheduledAuditError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .describeScheduledAudit({ scheduledAuditName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeScheduledAuditResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>scheduledAuditName</code> | <code>string</code> | The name of the scheduled audit whose information you want to get. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.describeScheduledAudit(request)`

- **OnSuccess**: <code>[DescribeScheduledAuditResponse](src/models/describe-scheduled-audit-response.ts)</code>
- **OnError**: throws <code>[Audit.DescribeScheduledAuditError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.describeScheduledAudit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeScheduledAuditResponse, Audit.DescribeScheduledAuditError&gt;</code>, with `result.value` of type <code>[DescribeScheduledAuditResponse](src/models/describe-scheduled-audit-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAuditFindings(request: Audit.ListAuditFindingsRequest, options?: RequestOptions): ApiPromise&lt;ListAuditFindingsResponse, Audit.ListAuditFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the findings (results) of a Device Defender audit or of the audits performed during a specified time period. (Findings are retained for 90 days.)

Requires permission to access the ListAuditFindings action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.listAuditFindings({ body: {} });
  // TODO: Handle 'response' of type ListAuditFindingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.ListAuditFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit.listAuditFindings({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAuditFindingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | Pagination limit |
| <code>nextToken?</code> | <code>string</code> | Pagination token |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuditFindingsRequest](src/models/audit-findings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.listAuditFindings(request)`

- **OnSuccess**: <code>[ListAuditFindingsResponse](src/models/list-audit-findings-response.ts)</code>
- **OnError**: throws <code>[Audit.ListAuditFindingsError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.listAuditFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAuditFindingsResponse, Audit.ListAuditFindingsError&gt;</code>, with `result.value` of type <code>[ListAuditFindingsResponse](src/models/list-audit-findings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAuditMitigationActionsExecutions(request: Audit.ListAuditMitigationActionsExecutionsRequest, options?: RequestOptions): ApiPromise&lt;ListAuditMitigationActionsExecutionsResponse, Audit.ListAuditMitigationActionsExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the status of audit mitigation action tasks that were executed.

Requires permission to access the ListAuditMitigationActionsExecutions action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.listAuditMitigationActionsExecutions({
    taskId: "some example string",
    findingId: "some example string",
  });
  // TODO: Handle 'response' of type ListAuditMitigationActionsExecutionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.ListAuditMitigationActionsExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .listAuditMitigationActionsExecutions({ taskId: "some example string", findingId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAuditMitigationActionsExecutionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | Specify this filter to limit results to actions for a specific audit mitigation actions task. |
| <code>findingId</code> | <code>string</code> | Specify this filter to limit results to those that were applied to a specific audit finding. |
| <code>actionStatus?</code> | <code>[AuditMitigationActionsExecutionStatus](src/models/audit-mitigation-actions-execution-status.ts)</code> | Specify this filter to limit results to those with a specific status. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. The default is 25. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.listAuditMitigationActionsExecutions(request)`

- **OnSuccess**: <code>[ListAuditMitigationActionsExecutionsResponse](src/models/list-audit-mitigation-actions-executions-response.ts)</code>
- **OnError**: throws <code>[Audit.ListAuditMitigationActionsExecutionsError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.listAuditMitigationActionsExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAuditMitigationActionsExecutionsResponse, Audit.ListAuditMitigationActionsExecutionsError&gt;</code>, with `result.value` of type <code>[ListAuditMitigationActionsExecutionsResponse](src/models/list-audit-mitigation-actions-executions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAuditMitigationActionsTasks(request: Audit.ListAuditMitigationActionsTasksRequest, options?: RequestOptions): ApiPromise&lt;ListAuditMitigationActionsTasksResponse, Audit.ListAuditMitigationActionsTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of audit mitigation action tasks that match the specified filters.

Requires permission to access the ListAuditMitigationActionsTasks action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.listAuditMitigationActionsTasks({
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  });
  // TODO: Handle 'response' of type ListAuditMitigationActionsTasksResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.ListAuditMitigationActionsTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .listAuditMitigationActionsTasks({
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAuditMitigationActionsTasksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startTime</code> | <code>Date</code> (date-time) | Specify this filter to limit results to tasks that began on or after a specific date and time. |
| <code>endTime</code> | <code>Date</code> (date-time) | Specify this filter to limit results to tasks that were completed or canceled on or before a specific date and time. |
| <code>auditTaskId?</code> | <code>string</code> | Specify this filter to limit results to tasks that were applied to results for a specific audit. |
| <code>findingId?</code> | <code>string</code> | Specify this filter to limit results to tasks that were applied to a specific audit finding. |
| <code>taskStatus?</code> | <code>[AuditMitigationActionsTaskStatus](src/models/audit-mitigation-actions-task-status.ts)</code> | Specify this filter to limit results to tasks that are in a specific state. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. The default is 25. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.listAuditMitigationActionsTasks(request)`

- **OnSuccess**: <code>[ListAuditMitigationActionsTasksResponse](src/models/list-audit-mitigation-actions-tasks-response.ts)</code>
- **OnError**: throws <code>[Audit.ListAuditMitigationActionsTasksError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.listAuditMitigationActionsTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAuditMitigationActionsTasksResponse, Audit.ListAuditMitigationActionsTasksError&gt;</code>, with `result.value` of type <code>[ListAuditMitigationActionsTasksResponse](src/models/list-audit-mitigation-actions-tasks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAuditSuppressions(request: Audit.ListAuditSuppressionsRequest, options?: RequestOptions): ApiPromise&lt;ListAuditSuppressionsResponse, Audit.ListAuditSuppressionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your Device Defender audit listings.

Requires permission to access the ListAuditSuppressions action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.listAuditSuppressions({ body: {} });
  // TODO: Handle 'response' of type ListAuditSuppressionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.ListAuditSuppressionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit.listAuditSuppressions({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAuditSuppressionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | Pagination limit |
| <code>nextToken?</code> | <code>string</code> | Pagination token |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuditSuppressionsListRequest](src/models/audit-suppressions-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.listAuditSuppressions(request)`

- **OnSuccess**: <code>[ListAuditSuppressionsResponse](src/models/list-audit-suppressions-response.ts)</code>
- **OnError**: throws <code>[Audit.ListAuditSuppressionsError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.listAuditSuppressions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAuditSuppressionsResponse, Audit.ListAuditSuppressionsError&gt;</code>, with `result.value` of type <code>[ListAuditSuppressionsResponse](src/models/list-audit-suppressions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAuditTasks(request: Audit.ListAuditTasksRequest, options?: RequestOptions): ApiPromise&lt;ListAuditTasksResponse, Audit.ListAuditTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Device Defender audits that have been performed during a given time period.

Requires permission to access the ListAuditTasks action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.listAuditTasks({
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  });
  // TODO: Handle 'response' of type ListAuditTasksResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.ListAuditTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .listAuditTasks({
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAuditTasksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startTime</code> | <code>Date</code> (date-time) | The beginning of the time period. Audit information is retained for a limited time (90 days). Requesting a start time prior to what is retained results in an "InvalidRequestException". |
| <code>endTime</code> | <code>Date</code> (date-time) | The end of the time period. |
| <code>taskType?</code> | <code>[AuditTaskType](src/models/audit-task-type.ts)</code> | A filter to limit the output to the specified type of audit: can be one of "ON_DEMAND_AUDIT_TASK" or "SCHEDULED__AUDIT_TASK". |
| <code>taskStatus?</code> | <code>[AuditMitigationActionsTaskStatus](src/models/audit-mitigation-actions-task-status.ts)</code> | A filter to limit the output to audits with the specified completion status: can be one of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED". |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. The default is 25. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.listAuditTasks(request)`

- **OnSuccess**: <code>[ListAuditTasksResponse](src/models/list-audit-tasks-response.ts)</code>
- **OnError**: throws <code>[Audit.ListAuditTasksError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.listAuditTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAuditTasksResponse, Audit.ListAuditTasksError&gt;</code>, with `result.value` of type <code>[ListAuditTasksResponse](src/models/list-audit-tasks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRelatedResourcesForAuditFinding(request: Audit.ListRelatedResourcesForAuditFindingRequest, options?: RequestOptions): ApiPromise&lt;ListRelatedResourcesForAuditFindingResponse, Audit.ListRelatedResourcesForAuditFindingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The related resources of an Audit finding. The following resources can be returned from calling this API:

DEVICE_CERTIFICATE

CA_CERTIFICATE

IOT_POLICY

COGNITO_IDENTITY_POOL

CLIENT_ID

ACCOUNT_SETTINGS

ROLE_ALIAS

IAM_ROLE

ISSUER_CERTIFICATE

This API is similar to DescribeAuditFinding's RelatedResources but provides pagination and is not limited to 10 resources. When calling DescribeAuditFinding for the intermediate CA revoked for active device certificates check, RelatedResources will not be populated. You must use this API, ListRelatedResourcesForAuditFinding, to list the certificates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.listRelatedResourcesForAuditFinding({
    findingId: "some example string",
  });
  // TODO: Handle 'response' of type ListRelatedResourcesForAuditFindingResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.ListRelatedResourcesForAuditFindingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .listRelatedResourcesForAuditFinding({ findingId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRelatedResourcesForAuditFindingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>findingId</code> | <code>string</code> | The finding Id. |
| <code>nextToken?</code> | <code>string</code> | A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.listRelatedResourcesForAuditFinding(request)`

- **OnSuccess**: <code>[ListRelatedResourcesForAuditFindingResponse](src/models/list-related-resources-for-audit-finding-response.ts)</code>
- **OnError**: throws <code>[Audit.ListRelatedResourcesForAuditFindingError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.listRelatedResourcesForAuditFinding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRelatedResourcesForAuditFindingResponse, Audit.ListRelatedResourcesForAuditFindingError&gt;</code>, with `result.value` of type <code>[ListRelatedResourcesForAuditFindingResponse](src/models/list-related-resources-for-audit-finding-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listScheduledAudits(request?: Audit.ListScheduledAuditsRequest, options?: RequestOptions): ApiPromise&lt;ListScheduledAuditsResponse, Audit.ListScheduledAuditsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of your scheduled audits.

Requires permission to access the ListScheduledAudits action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.listScheduledAudits();
  // TODO: Handle 'response' of type ListScheduledAuditsResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.ListScheduledAuditsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit.listScheduledAudits().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListScheduledAuditsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. The default is 25. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.listScheduledAudits(request)`

- **OnSuccess**: <code>[ListScheduledAuditsResponse](src/models/list-scheduled-audits-response.ts)</code>
- **OnError**: throws <code>[Audit.ListScheduledAuditsError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.listScheduledAudits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListScheduledAuditsResponse, Audit.ListScheduledAuditsError&gt;</code>, with `result.value` of type <code>[ListScheduledAuditsResponse](src/models/list-scheduled-audits-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startAuditMitigationActionsTask(request: Audit.StartAuditMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise&lt;StartAuditMitigationActionsTaskResponse, Audit.StartAuditMitigationActionsTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a task that applies a set of mitigation actions to the specified target.

Requires permission to access the StartAuditMitigationActionsTask action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.startAuditMitigationActionsTask({
    taskId: "some example string",
    body: { target: {}, auditCheckToActionsMapping: { key: {} }, clientRequestToken: "some example string" },
  });
  // TODO: Handle 'response' of type StartAuditMitigationActionsTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.StartAuditMitigationActionsTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .startAuditMitigationActionsTask({
    taskId: "some example string",
    body: { target: {}, auditCheckToActionsMapping: { key: {} }, clientRequestToken: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartAuditMitigationActionsTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | A unique identifier for the task. You can use this identifier to check the status of the task or to cancel it. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuditMitigationactionsTasksRequest](src/models/audit-mitigationactions-tasks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.startAuditMitigationActionsTask(request)`

- **OnSuccess**: <code>[StartAuditMitigationActionsTaskResponse](src/models/start-audit-mitigation-actions-task-response.ts)</code>
- **OnError**: throws <code>[Audit.StartAuditMitigationActionsTaskError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.startAuditMitigationActionsTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartAuditMitigationActionsTaskResponse, Audit.StartAuditMitigationActionsTaskError&gt;</code>, with `result.value` of type <code>[StartAuditMitigationActionsTaskResponse](src/models/start-audit-mitigation-actions-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startOnDemandAuditTask(request: Audit.StartOnDemandAuditTaskRequest, options?: RequestOptions): ApiPromise&lt;StartOnDemandAuditTaskResponse, Audit.StartOnDemandAuditTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an on-demand Device Defender audit.

Requires permission to access the StartOnDemandAuditTask action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.startOnDemandAuditTask({
    body: { targetCheckNames: ["some example string"] },
  });
  // TODO: Handle 'response' of type StartOnDemandAuditTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.StartOnDemandAuditTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .startOnDemandAuditTask({ body: { targetCheckNames: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartOnDemandAuditTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuditTasksRequest](src/models/audit-tasks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.startOnDemandAuditTask(request)`

- **OnSuccess**: <code>[StartOnDemandAuditTaskResponse](src/models/start-on-demand-audit-task-response.ts)</code>
- **OnError**: throws <code>[Audit.StartOnDemandAuditTaskError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.startOnDemandAuditTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartOnDemandAuditTaskResponse, Audit.StartOnDemandAuditTaskError&gt;</code>, with `result.value` of type <code>[StartOnDemandAuditTaskResponse](src/models/start-on-demand-audit-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAccountAuditConfiguration(request: Audit.UpdateAccountAuditConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Audit.UpdateAccountAuditConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Configures or reconfigures the Device Defender audit settings for this account. Settings include how audit notifications are sent and which audit checks are enabled or disabled.

Requires permission to access the UpdateAccountAuditConfiguration action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.updateAccountAuditConfiguration({ body: {} });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Audit.UpdateAccountAuditConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit.updateAccountAuditConfiguration({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuditConfigurationRequest](src/models/audit-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.updateAccountAuditConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Audit.UpdateAccountAuditConfigurationError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.updateAccountAuditConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Audit.UpdateAccountAuditConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAuditSuppression(request: Audit.UpdateAuditSuppressionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Audit.UpdateAuditSuppressionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a Device Defender audit suppression.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.updateAuditSuppression({
    body: { checkName: "some example string", resourceIdentifier: {} },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Audit.UpdateAuditSuppressionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .updateAuditSuppression({ body: { checkName: "some example string", resourceIdentifier: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuditSuppressionsUpdateRequest](src/models/audit-suppressions-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.updateAuditSuppression(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Audit.UpdateAuditSuppressionError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.updateAuditSuppression(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Audit.UpdateAuditSuppressionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateScheduledAudit(request: Audit.UpdateScheduledAuditRequest, options?: RequestOptions): ApiPromise&lt;UpdateScheduledAuditResponse, Audit.UpdateScheduledAuditError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a scheduled audit, including which checks are performed and how often the audit takes place.

Requires permission to access the UpdateScheduledAudit action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.audit.updateScheduledAudit({
    scheduledAuditName: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type UpdateScheduledAuditResponse
} catch (err) {
  // TODO: Handle 'err' of type Audit.UpdateScheduledAuditError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.audit
  .updateScheduledAudit({ scheduledAuditName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateScheduledAuditResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>scheduledAuditName</code> | <code>string</code> | The name of the scheduled audit. (Max. 128 chars) |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuditScheduledauditsRequestUpdateScheduledAudit](src/models/audit-scheduledaudits-request-update-scheduled-audit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.audit.updateScheduledAudit(request)`

- **OnSuccess**: <code>[UpdateScheduledAuditResponse](src/models/update-scheduled-audit-response.ts)</code>
- **OnError**: throws <code>[Audit.UpdateScheduledAuditError](src/resources/audit.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.audit.updateScheduledAudit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateScheduledAuditResponse, Audit.UpdateScheduledAuditError&gt;</code>, with `result.value` of type <code>[UpdateScheduledAuditResponse](src/models/update-scheduled-audit-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Authorizer

> Source: [Authorizer](src/resources/authorizer.ts)

<details>
<summary><code>createAuthorizer(request: Authorizer.CreateAuthorizerRequest, options?: RequestOptions): ApiPromise&lt;CreateAuthorizerResponse, Authorizer.CreateAuthorizerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an authorizer.

Requires permission to access the CreateAuthorizer action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizer.createAuthorizer({
    authorizerName: "some example string",
    body: { authorizerFunctionArn: "some example string" },
  });
  // TODO: Handle 'response' of type CreateAuthorizerResponse
} catch (err) {
  // TODO: Handle 'err' of type Authorizer.CreateAuthorizerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizer
  .createAuthorizer({
    authorizerName: "some example string",
    body: { authorizerFunctionArn: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAuthorizerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>authorizerName</code> | <code>string</code> | The authorizer name. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuthorizerRequest](src/models/authorizer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizer.createAuthorizer(request)`

- **OnSuccess**: <code>[CreateAuthorizerResponse](src/models/create-authorizer-response.ts)</code>
- **OnError**: throws <code>[Authorizer.CreateAuthorizerError](src/resources/authorizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizer.createAuthorizer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAuthorizerResponse, Authorizer.CreateAuthorizerError&gt;</code>, with `result.value` of type <code>[CreateAuthorizerResponse](src/models/create-authorizer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAuthorizer(request: Authorizer.DeleteAuthorizerRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Authorizer.DeleteAuthorizerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an authorizer.

Requires permission to access the DeleteAuthorizer action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizer.deleteAuthorizer({ authorizerName: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Authorizer.DeleteAuthorizerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizer
  .deleteAuthorizer({ authorizerName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>authorizerName</code> | <code>string</code> | The name of the authorizer to delete. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizer.deleteAuthorizer(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Authorizer.DeleteAuthorizerError](src/resources/authorizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizer.deleteAuthorizer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Authorizer.DeleteAuthorizerError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAuthorizer(request: Authorizer.DescribeAuthorizerRequest, options?: RequestOptions): ApiPromise&lt;DescribeAuthorizerResponse, Authorizer.DescribeAuthorizerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes an authorizer.

Requires permission to access the DescribeAuthorizer action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizer.describeAuthorizer({ authorizerName: "some example string" });
  // TODO: Handle 'response' of type DescribeAuthorizerResponse
} catch (err) {
  // TODO: Handle 'err' of type Authorizer.DescribeAuthorizerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizer
  .describeAuthorizer({ authorizerName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAuthorizerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>authorizerName</code> | <code>string</code> | The name of the authorizer to describe. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizer.describeAuthorizer(request)`

- **OnSuccess**: <code>[DescribeAuthorizerResponse](src/models/describe-authorizer-response.ts)</code>
- **OnError**: throws <code>[Authorizer.DescribeAuthorizerError](src/resources/authorizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizer.describeAuthorizer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAuthorizerResponse, Authorizer.DescribeAuthorizerError&gt;</code>, with `result.value` of type <code>[DescribeAuthorizerResponse](src/models/describe-authorizer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testInvokeAuthorizer(request: Authorizer.TestInvokeAuthorizerRequest, options?: RequestOptions): ApiPromise&lt;TestInvokeAuthorizerResponse, Authorizer.TestInvokeAuthorizerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tests a custom authorization behavior by invoking a specified custom authorizer. Use this to test and debug the custom authorization behavior of devices that connect to the IoT device gateway.

Requires permission to access the TestInvokeAuthorizer action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizer.testInvokeAuthorizer({
    authorizerName: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type TestInvokeAuthorizerResponse
} catch (err) {
  // TODO: Handle 'err' of type Authorizer.TestInvokeAuthorizerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizer
  .testInvokeAuthorizer({ authorizerName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TestInvokeAuthorizerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>authorizerName</code> | <code>string</code> | The custom authorizer name. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuthorizerTestRequest](src/models/authorizer-test-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizer.testInvokeAuthorizer(request)`

- **OnSuccess**: <code>[TestInvokeAuthorizerResponse](src/models/test-invoke-authorizer-response.ts)</code>
- **OnError**: throws <code>[Authorizer.TestInvokeAuthorizerError](src/resources/authorizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizer.testInvokeAuthorizer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TestInvokeAuthorizerResponse, Authorizer.TestInvokeAuthorizerError&gt;</code>, with `result.value` of type <code>[TestInvokeAuthorizerResponse](src/models/test-invoke-authorizer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAuthorizer(request: Authorizer.UpdateAuthorizerRequest, options?: RequestOptions): ApiPromise&lt;UpdateAuthorizerResponse, Authorizer.UpdateAuthorizerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an authorizer.

Requires permission to access the UpdateAuthorizer action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizer.updateAuthorizer({
    authorizerName: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type UpdateAuthorizerResponse
} catch (err) {
  // TODO: Handle 'err' of type Authorizer.UpdateAuthorizerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizer
  .updateAuthorizer({ authorizerName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAuthorizerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>authorizerName</code> | <code>string</code> | The authorizer name. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[AuthorizerRequestUpdateAuthorizer](src/models/authorizer-request-update-authorizer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizer.updateAuthorizer(request)`

- **OnSuccess**: <code>[UpdateAuthorizerResponse](src/models/update-authorizer-response.ts)</code>
- **OnError**: throws <code>[Authorizer.UpdateAuthorizerError](src/resources/authorizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizer.updateAuthorizer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAuthorizerResponse, Authorizer.UpdateAuthorizerError&gt;</code>, with `result.value` of type <code>[UpdateAuthorizerResponse](src/models/update-authorizer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Authorizers

> Source: [Authorizers](src/resources/authorizers.ts)

<details>
<summary><code>listAuthorizers(request?: Authorizers.ListAuthorizersRequest, options?: RequestOptions): ApiPromise&lt;ListAuthorizersResponse, Authorizers.ListAuthorizersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the authorizers registered in your account.

Requires permission to access the ListAuthorizers action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorizers.listAuthorizers();
  // TODO: Handle 'response' of type ListAuthorizersResponse
} catch (err) {
  // TODO: Handle 'err' of type Authorizers.ListAuthorizersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorizers.listAuthorizers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAuthorizersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pageSize?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>marker?</code> | <code>string</code> | A marker used to get the next set of results. |
| <code>isAscendingOrder?</code> | <code>boolean</code> | Return the list of authorizers in ascending alphabetical order. |
| <code>status?</code> | <code>[StatusAwsIoTAuthorizersApi](src/models/status-aws-io-tauthorizers-api.ts)</code> | The status of the list authorizers request. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorizers.listAuthorizers(request)`

- **OnSuccess**: <code>[ListAuthorizersResponse](src/models/list-authorizers-response.ts)</code>
- **OnError**: throws <code>[Authorizers.ListAuthorizersError](src/resources/authorizers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorizers.listAuthorizers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAuthorizersResponse, Authorizers.ListAuthorizersError&gt;</code>, with `result.value` of type <code>[ListAuthorizersResponse](src/models/list-authorizers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## BehaviorModelTraining

> Source: [BehaviorModelTraining](src/resources/behavior-model-training.ts)

<details>
<summary><code>getBehaviorModelTrainingSummaries(request?: BehaviorModelTraining.GetBehaviorModelTrainingSummariesRequest, options?: RequestOptions): ApiPromise&lt;GetBehaviorModelTrainingSummariesResponse, BehaviorModelTraining.GetBehaviorModelTrainingSummariesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a Device Defender's ML Detect Security Profile training model's status.

Requires permission to access the GetBehaviorModelTrainingSummaries action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.behaviorModelTraining.getBehaviorModelTrainingSummaries();
  // TODO: Handle 'response' of type GetBehaviorModelTrainingSummariesResponse
} catch (err) {
  // TODO: Handle 'err' of type BehaviorModelTraining.GetBehaviorModelTrainingSummariesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.behaviorModelTraining.getBehaviorModelTrainingSummaries().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBehaviorModelTrainingSummariesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>securityProfileName?</code> | <code>string</code> | The name of the security profile. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. The default is 10. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.behaviorModelTraining.getBehaviorModelTrainingSummaries(request)`

- **OnSuccess**: <code>[GetBehaviorModelTrainingSummariesResponse](src/models/get-behavior-model-training-summaries-response.ts)</code>
- **OnError**: throws <code>[BehaviorModelTraining.GetBehaviorModelTrainingSummariesError](src/resources/behavior-model-training.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.behaviorModelTraining.getBehaviorModelTrainingSummaries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBehaviorModelTrainingSummariesResponse, BehaviorModelTraining.GetBehaviorModelTrainingSummariesError&gt;</code>, with `result.value` of type <code>[GetBehaviorModelTrainingSummariesResponse](src/models/get-behavior-model-training-summaries-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## BillingGroups

> Source: [BillingGroups](src/resources/billing-groups.ts)

<details>
<summary><code>addThingToBillingGroup(request: BillingGroups.AddThingToBillingGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, BillingGroups.AddThingToBillingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a thing to a billing group.

Requires permission to access the AddThingToBillingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.billingGroups.addThingToBillingGroup({ body: {} });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type BillingGroups.AddThingToBillingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billingGroups.addThingToBillingGroup({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[BillingGroupsAddThingToBillingGroupRequest](src/models/billing-groups-add-thing-to-billing-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billingGroups.addThingToBillingGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[BillingGroups.AddThingToBillingGroupError](src/resources/billing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billingGroups.addThingToBillingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, BillingGroups.AddThingToBillingGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createBillingGroup(request: BillingGroups.CreateBillingGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateBillingGroupResponse, BillingGroups.CreateBillingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a billing group.

Requires permission to access the CreateBillingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.billingGroups.createBillingGroup({
    billingGroupName: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type CreateBillingGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type BillingGroups.CreateBillingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billingGroups
  .createBillingGroup({ billingGroupName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateBillingGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>billingGroupName</code> | <code>string</code> | The name you wish to give to the billing group. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[BillingGroupsRequest](src/models/billing-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billingGroups.createBillingGroup(request)`

- **OnSuccess**: <code>[CreateBillingGroupResponse](src/models/create-billing-group-response.ts)</code>
- **OnError**: throws <code>[BillingGroups.CreateBillingGroupError](src/resources/billing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billingGroups.createBillingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateBillingGroupResponse, BillingGroups.CreateBillingGroupError&gt;</code>, with `result.value` of type <code>[CreateBillingGroupResponse](src/models/create-billing-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBillingGroup(request: BillingGroups.DeleteBillingGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, BillingGroups.DeleteBillingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the billing group.

Requires permission to access the DeleteBillingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.billingGroups.deleteBillingGroup({ billingGroupName: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type BillingGroups.DeleteBillingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billingGroups
  .deleteBillingGroup({ billingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>billingGroupName</code> | <code>string</code> | The name of the billing group. |
| <code>expectedVersion?</code> | <code>number</code> | The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>DeleteBillingGroup</code> request is rejected with a <code>VersionConflictException</code>. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billingGroups.deleteBillingGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[BillingGroups.DeleteBillingGroupError](src/resources/billing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billingGroups.deleteBillingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, BillingGroups.DeleteBillingGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBillingGroup(request: BillingGroups.DescribeBillingGroupRequest, options?: RequestOptions): ApiPromise&lt;DescribeBillingGroupResponse, BillingGroups.DescribeBillingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a billing group.

Requires permission to access the DescribeBillingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.billingGroups.describeBillingGroup({
    billingGroupName: "some example string",
  });
  // TODO: Handle 'response' of type DescribeBillingGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type BillingGroups.DescribeBillingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billingGroups
  .describeBillingGroup({ billingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeBillingGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>billingGroupName</code> | <code>string</code> | The name of the billing group. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billingGroups.describeBillingGroup(request)`

- **OnSuccess**: <code>[DescribeBillingGroupResponse](src/models/describe-billing-group-response.ts)</code>
- **OnError**: throws <code>[BillingGroups.DescribeBillingGroupError](src/resources/billing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billingGroups.describeBillingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeBillingGroupResponse, BillingGroups.DescribeBillingGroupError&gt;</code>, with `result.value` of type <code>[DescribeBillingGroupResponse](src/models/describe-billing-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBillingGroups(request?: BillingGroups.ListBillingGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListBillingGroupsResponse, BillingGroups.ListBillingGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the billing groups you have created.

Requires permission to access the ListBillingGroups action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.billingGroups.listBillingGroups();
  // TODO: Handle 'response' of type ListBillingGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type BillingGroups.ListBillingGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billingGroups.listBillingGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBillingGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return per request. |
| <code>namePrefixFilter?</code> | <code>string</code> | Limit the results to billing groups whose names have the given prefix. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billingGroups.listBillingGroups(request)`

- **OnSuccess**: <code>[ListBillingGroupsResponse](src/models/list-billing-groups-response.ts)</code>
- **OnError**: throws <code>[BillingGroups.ListBillingGroupsError](src/resources/billing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billingGroups.listBillingGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBillingGroupsResponse, BillingGroups.ListBillingGroupsError&gt;</code>, with `result.value` of type <code>[ListBillingGroupsResponse](src/models/list-billing-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThingsInBillingGroup(request: BillingGroups.ListThingsInBillingGroupRequest, options?: RequestOptions): ApiPromise&lt;ListThingsInBillingGroupResponse, BillingGroups.ListThingsInBillingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the things you have added to the given billing group.

Requires permission to access the ListThingsInBillingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.billingGroups.listThingsInBillingGroup({
    billingGroupName: "some example string",
  });
  // TODO: Handle 'response' of type ListThingsInBillingGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type BillingGroups.ListThingsInBillingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billingGroups
  .listThingsInBillingGroup({ billingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListThingsInBillingGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>billingGroupName</code> | <code>string</code> | The name of the billing group. |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return per request. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billingGroups.listThingsInBillingGroup(request)`

- **OnSuccess**: <code>[ListThingsInBillingGroupResponse](src/models/list-things-in-billing-group-response.ts)</code>
- **OnError**: throws <code>[BillingGroups.ListThingsInBillingGroupError](src/resources/billing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billingGroups.listThingsInBillingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListThingsInBillingGroupResponse, BillingGroups.ListThingsInBillingGroupError&gt;</code>, with `result.value` of type <code>[ListThingsInBillingGroupResponse](src/models/list-things-in-billing-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeThingFromBillingGroup(request: BillingGroups.RemoveThingFromBillingGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, BillingGroups.RemoveThingFromBillingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the given thing from the billing group.

Requires permission to access the RemoveThingFromBillingGroup action.

This call is asynchronous. It might take several seconds for the detachment to propagate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.billingGroups.removeThingFromBillingGroup({ body: {} });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type BillingGroups.RemoveThingFromBillingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billingGroups.removeThingFromBillingGroup({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[BillingGroupsRemoveThingFromBillingGroupRequest](src/models/billing-groups-remove-thing-from-billing-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billingGroups.removeThingFromBillingGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[BillingGroups.RemoveThingFromBillingGroupError](src/resources/billing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billingGroups.removeThingFromBillingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, BillingGroups.RemoveThingFromBillingGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBillingGroup(request: BillingGroups.UpdateBillingGroupRequest, options?: RequestOptions): ApiPromise&lt;UpdateBillingGroupResponse, BillingGroups.UpdateBillingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates information about the billing group.

Requires permission to access the UpdateBillingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.billingGroups.updateBillingGroup({
    billingGroupName: "some example string",
    body: { billingGroupProperties: {} },
  });
  // TODO: Handle 'response' of type UpdateBillingGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type BillingGroups.UpdateBillingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billingGroups
  .updateBillingGroup({ billingGroupName: "some example string", body: { billingGroupProperties: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateBillingGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>billingGroupName</code> | <code>string</code> | The name of the billing group. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[BillingGroupsRequestUpdateBillingGroup](src/models/billing-groups-request-update-billing-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billingGroups.updateBillingGroup(request)`

- **OnSuccess**: <code>[UpdateBillingGroupResponse](src/models/update-billing-group-response.ts)</code>
- **OnError**: throws <code>[BillingGroups.UpdateBillingGroupError](src/resources/billing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billingGroups.updateBillingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateBillingGroupResponse, BillingGroups.UpdateBillingGroupError&gt;</code>, with `result.value` of type <code>[UpdateBillingGroupResponse](src/models/update-billing-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CacertificateApi

> Source: [CacertificateApi](src/resources/cacertificate-api.ts)

<details>
<summary><code>deleteCaCertificate(request: CacertificateApi.DeleteCaCertificateRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CacertificateApi.DeleteCaCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a registered CA certificate.

Requires permission to access the DeleteCACertificate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cacertificateApi.deleteCaCertificate({
    caCertificateId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CacertificateApi.DeleteCaCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cacertificateApi
  .deleteCaCertificate({ caCertificateId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>caCertificateId</code> | <code>string</code> | The ID of the certificate to delete. (The last part of the certificate ARN contains the certificate ID.) |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cacertificateApi.deleteCaCertificate(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CacertificateApi.DeleteCaCertificateError](src/resources/cacertificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cacertificateApi.deleteCaCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CacertificateApi.DeleteCaCertificateError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCaCertificate(request: CacertificateApi.DescribeCaCertificateRequest, options?: RequestOptions): ApiPromise&lt;DescribeCaCertificateResponse, CacertificateApi.DescribeCaCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a registered CA certificate.

Requires permission to access the DescribeCACertificate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cacertificateApi.describeCaCertificate({
    caCertificateId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeCaCertificateResponse
} catch (err) {
  // TODO: Handle 'err' of type CacertificateApi.DescribeCaCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cacertificateApi
  .describeCaCertificate({ caCertificateId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeCaCertificateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>caCertificateId</code> | <code>string</code> | The CA certificate identifier. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cacertificateApi.describeCaCertificate(request)`

- **OnSuccess**: <code>[DescribeCaCertificateResponse](src/models/describe-ca-certificate-response.ts)</code>
- **OnError**: throws <code>[CacertificateApi.DescribeCaCertificateError](src/resources/cacertificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cacertificateApi.describeCaCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeCaCertificateResponse, CacertificateApi.DescribeCaCertificateError&gt;</code>, with `result.value` of type <code>[DescribeCaCertificateResponse](src/models/describe-ca-certificate-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerCaCertificate(request: CacertificateApi.RegisterCaCertificateRequest, options?: RequestOptions): ApiPromise&lt;RegisterCaCertificateResponse, CacertificateApi.RegisterCaCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a CA certificate with Amazon Web Services IoT Core. There is no limit to the number of CA certificates you can register in your Amazon Web Services account. You can register up to 10 CA certificates with the same CA subject field per Amazon Web Services account.

Requires permission to access the RegisterCACertificate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cacertificateApi.registerCaCertificate({
    body: { caCertificate: "some example string" },
  });
  // TODO: Handle 'response' of type RegisterCaCertificateResponse
} catch (err) {
  // TODO: Handle 'err' of type CacertificateApi.RegisterCaCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cacertificateApi
  .registerCaCertificate({ body: { caCertificate: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterCaCertificateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>setAsActive?</code> | <code>boolean</code> | <p>A boolean value that specifies if the CA certificate is set to active.</p> <p>Valid values: <code>ACTIVE \| INACTIVE</code> </p> |
| <code>allowAutoRegistration?</code> | <code>boolean</code> | Allows this CA certificate to be used for auto registration of device certificates. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[CacertificateRequestRegisterCaCertificate](src/models/cacertificate-request-register-ca-certificate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cacertificateApi.registerCaCertificate(request)`

- **OnSuccess**: <code>[RegisterCaCertificateResponse](src/models/register-ca-certificate-response.ts)</code>
- **OnError**: throws <code>[CacertificateApi.RegisterCaCertificateError](src/resources/cacertificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cacertificateApi.registerCaCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterCaCertificateResponse, CacertificateApi.RegisterCaCertificateError&gt;</code>, with `result.value` of type <code>[RegisterCaCertificateResponse](src/models/register-ca-certificate-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCaCertificate(request: CacertificateApi.UpdateCaCertificateRequest, options?: RequestOptions): ApiPromise&lt;undefined, CacertificateApi.UpdateCaCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a registered CA certificate.

Requires permission to access the UpdateCACertificate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.cacertificateApi.updateCaCertificate({ caCertificateId: "some example string", body: {} });
} catch (err) {
  // TODO: Handle 'err' of type CacertificateApi.UpdateCaCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cacertificateApi
  .updateCaCertificate({ caCertificateId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>caCertificateId</code> | <code>string</code> | The CA certificate identifier. |
| <code>newStatus?</code> | <code>[CaCertificateStatus](src/models/ca-certificate-status.ts)</code> | <p>The updated status of the CA certificate.</p> <p> <b>Note:</b> The status value REGISTER_INACTIVE is deprecated and should not be used.</p> |
| <code>newAutoRegistrationStatus?</code> | <code>[AutoRegistrationStatus](src/models/auto-registration-status.ts)</code> | The new value for the auto registration status. Valid values are: "ENABLE" or "DISABLE". |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[CacertificateRequest](src/models/cacertificate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cacertificateApi.updateCaCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CacertificateApi.UpdateCaCertificateError](src/resources/cacertificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cacertificateApi.updateCaCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CacertificateApi.UpdateCaCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Cacertificates

> Source: [Cacertificates](src/resources/cacertificates.ts)

<details>
<summary><code>listCaCertificates(request?: Cacertificates.ListCaCertificatesRequest, options?: RequestOptions): ApiPromise&lt;ListCaCertificatesResponse, Cacertificates.ListCaCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the CA certificates registered for your Amazon Web Services account.

The results are paginated with a default page size of 25. You can use the returned marker to retrieve additional results.

Requires permission to access the ListCACertificates action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cacertificates.listCaCertificates();
  // TODO: Handle 'response' of type ListCaCertificatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Cacertificates.ListCaCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cacertificates.listCaCertificates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCaCertificatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pageSize?</code> | <code>number</code> | The result page size. |
| <code>marker?</code> | <code>string</code> | The marker for the next set of results. |
| <code>isAscendingOrder?</code> | <code>boolean</code> | Determines the order of the results. |
| <code>templateName?</code> | <code>string</code> | The name of the provisioning template. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cacertificates.listCaCertificates(request)`

- **OnSuccess**: <code>[ListCaCertificatesResponse](src/models/list-ca-certificates-response.ts)</code>
- **OnError**: throws <code>[Cacertificates.ListCaCertificatesError](src/resources/cacertificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cacertificates.listCaCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCaCertificatesResponse, Cacertificates.ListCaCertificatesError&gt;</code>, with `result.value` of type <code>[ListCaCertificatesResponse](src/models/list-ca-certificates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CancelCertificateTransfer

> Source: [CancelCertificateTransfer](src/resources/cancel-certificate-transfer.ts)

<details>
<summary><code>cancelCertificateTransfer(request: CancelCertificateTransfer.CancelCertificateTransferRequest, options?: RequestOptions): ApiPromise&lt;undefined, CancelCertificateTransfer.CancelCertificateTransferError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a pending transfer for the specified certificate.

Note Only the transfer source account can use this operation to cancel a transfer. (Transfer destinations can use RejectCertificateTransfer instead.) After transfer, IoT returns the certificate to the source account in the INACTIVE state. After the destination account has accepted the transfer, the transfer cannot be cancelled.

After a certificate transfer is cancelled, the status of the certificate changes from PENDING_TRANSFER to INACTIVE.

Requires permission to access the CancelCertificateTransfer action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.cancelCertificateTransfer.cancelCertificateTransfer({ certificateId: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type CancelCertificateTransfer.CancelCertificateTransferError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cancelCertificateTransfer
  .cancelCertificateTransfer({ certificateId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>certificateId</code> | <code>string</code> | The ID of the certificate. (The last part of the certificate ARN contains the certificate ID.) |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cancelCertificateTransfer.cancelCertificateTransfer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CancelCertificateTransfer.CancelCertificateTransferError](src/resources/cancel-certificate-transfer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cancelCertificateTransfer.cancelCertificateTransfer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CancelCertificateTransfer.CancelCertificateTransferError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CertificateApi

> Source: [CertificateApi](src/resources/certificate-api.ts)

<details>
<summary><code>registerCertificate(request: CertificateApi.RegisterCertificateRequest, options?: RequestOptions): ApiPromise&lt;RegisterCertificateResponse, CertificateApi.RegisterCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a device certificate with IoT in the same certificate mode as the signing CA. If you have more than one CA certificate that has the same subject field, you must specify the CA certificate that was used to sign the device certificate being registered.

Requires permission to access the RegisterCertificate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificateApi.registerCertificate({
    body: { certificatePem: "some example string" },
  });
  // TODO: Handle 'response' of type RegisterCertificateResponse
} catch (err) {
  // TODO: Handle 'err' of type CertificateApi.RegisterCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificateApi
  .registerCertificate({ body: { certificatePem: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterCertificateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>setAsActive?</code> | <code>boolean</code> | <p>A boolean value that specifies if the certificate is set to active.</p> <p>Valid values: <code>ACTIVE \| INACTIVE</code> </p> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[CertificateRegisterRequest](src/models/certificate-register-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificateApi.registerCertificate(request)`

- **OnSuccess**: <code>[RegisterCertificateResponse](src/models/register-certificate-response.ts)</code>
- **OnError**: throws <code>[CertificateApi.RegisterCertificateError](src/resources/certificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificateApi.registerCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterCertificateResponse, CertificateApi.RegisterCertificateError&gt;</code>, with `result.value` of type <code>[RegisterCertificateResponse](src/models/register-certificate-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerCertificateWithoutCa(request: CertificateApi.RegisterCertificateWithoutCaRequest, options?: RequestOptions): ApiPromise&lt;RegisterCertificateWithoutCaResponse, CertificateApi.RegisterCertificateWithoutCaError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Register a certificate that does not have a certificate authority (CA). For supported certificates, consult Certificate signing algorithms supported by IoT.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificateApi.registerCertificateWithoutCa({
    body: { certificatePem: "some example string" },
  });
  // TODO: Handle 'response' of type RegisterCertificateWithoutCaResponse
} catch (err) {
  // TODO: Handle 'err' of type CertificateApi.RegisterCertificateWithoutCaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificateApi
  .registerCertificateWithoutCa({ body: { certificatePem: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterCertificateWithoutCaResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[CertificateRegisterNoCaRequest](src/models/certificate-register-no-ca-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificateApi.registerCertificateWithoutCa(request)`

- **OnSuccess**: <code>[RegisterCertificateWithoutCaResponse](src/models/register-certificate-without-ca-response.ts)</code>
- **OnError**: throws <code>[CertificateApi.RegisterCertificateWithoutCaError](src/resources/certificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificateApi.registerCertificateWithoutCa(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterCertificateWithoutCaResponse, CertificateApi.RegisterCertificateWithoutCaError&gt;</code>, with `result.value` of type <code>[RegisterCertificateWithoutCaResponse](src/models/register-certificate-without-ca-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Certificates

> Source: [Certificates](src/resources/certificates.ts)

<details>
<summary><code>createCertificateFromCsr(request: Certificates.CreateCertificateFromCsrRequest, options?: RequestOptions): ApiPromise&lt;CreateCertificateFromCsrResponse, Certificates.CreateCertificateFromCsrError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an X.509 certificate using the specified certificate signing request.

Requires permission to access the CreateCertificateFromCsr action.

The CSR must include a public key that is either an RSA key with a length of at least 2048 bits or an ECC key from NIST P-25 or NIST P-384 curves. For supported certificates, consult Certificate signing algorithms supported by IoT.

Reusing the same certificate signing request (CSR) results in a distinct certificate.

You can create multiple certificates in a batch by creating a directory, copying multiple .csr files into that directory, and then specifying that directory on the command line. The following commands show how to create a batch of certificates given a batch of CSRs. In the following commands, we assume that a set of CSRs are located inside of the directory my-csr-directory:

On Linux and OS X, the command is:

$ ls my-csr-directory/ | xargs -I {} aws iot create-certificate-from-csr --certificate-signing-request file://my-csr-directory/{}

This command lists all of the CSRs in my-csr-directory and pipes each CSR file name to the aws iot create-certificate-from-csr Amazon Web Services CLI command to create a certificate for the corresponding CSR.

You can also run the aws iot create-certificate-from-csr part of the command in parallel to speed up the certificate creation process:

$ ls my-csr-directory/ | xargs -P 10 -I {} aws iot create-certificate-from-csr --certificate-signing-request file://my-csr-directory/{}

On Windows PowerShell, the command to create certificates for all CSRs in my-csr-directory is:

> ls -Name my-csr-directory | %{aws iot create-certificate-from-csr --certificate-signing-request file://my-csr-directory/$_}

On a Windows command prompt, the command to create certificates for all CSRs in my-csr-directory is:

> forfiles /p my-csr-directory /c "cmd /c aws iot create-certificate-from-csr --certificate-signing-request file://@path"

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificates.createCertificateFromCsr({
    body: { certificateSigningRequest: "some example string" },
  });
  // TODO: Handle 'response' of type CreateCertificateFromCsrResponse
} catch (err) {
  // TODO: Handle 'err' of type Certificates.CreateCertificateFromCsrError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .createCertificateFromCsr({ body: { certificateSigningRequest: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCertificateFromCsrResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>setAsActive?</code> | <code>boolean</code> | Specifies whether the certificate is active. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[CertificatesRequest](src/models/certificates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.createCertificateFromCsr(request)`

- **OnSuccess**: <code>[CreateCertificateFromCsrResponse](src/models/create-certificate-from-csr-response.ts)</code>
- **OnError**: throws <code>[Certificates.CreateCertificateFromCsrError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.createCertificateFromCsr(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCertificateFromCsrResponse, Certificates.CreateCertificateFromCsrError&gt;</code>, with `result.value` of type <code>[CreateCertificateFromCsrResponse](src/models/create-certificate-from-csr-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCertificate(request: Certificates.DeleteCertificateRequest, options?: RequestOptions): ApiPromise&lt;undefined, Certificates.DeleteCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified certificate.

A certificate cannot be deleted if it has a policy or IoT thing attached to it or if its status is set to ACTIVE. To delete a certificate, first use the DetachPolicy action to detach all policies. Next, use the UpdateCertificate action to set the certificate to the INACTIVE status.

Requires permission to access the DeleteCertificate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.certificates.deleteCertificate({ certificateId: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Certificates.DeleteCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .deleteCertificate({ certificateId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>certificateId</code> | <code>string</code> | The ID of the certificate. (The last part of the certificate ARN contains the certificate ID.) |
| <code>forceDelete?</code> | <code>boolean</code> | Forces the deletion of a certificate if it is inactive and is not attached to an IoT thing. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.deleteCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Certificates.DeleteCertificateError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.deleteCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Certificates.DeleteCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCertificate(request: Certificates.DescribeCertificateRequest, options?: RequestOptions): ApiPromise&lt;DescribeCertificateResponse, Certificates.DescribeCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified certificate.

Requires permission to access the DescribeCertificate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificates.describeCertificate({ certificateId: "some example string" });
  // TODO: Handle 'response' of type DescribeCertificateResponse
} catch (err) {
  // TODO: Handle 'err' of type Certificates.DescribeCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .describeCertificate({ certificateId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeCertificateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>certificateId</code> | <code>string</code> | The ID of the certificate. (The last part of the certificate ARN contains the certificate ID.) |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.describeCertificate(request)`

- **OnSuccess**: <code>[DescribeCertificateResponse](src/models/describe-certificate-response.ts)</code>
- **OnError**: throws <code>[Certificates.DescribeCertificateError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.describeCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeCertificateResponse, Certificates.DescribeCertificateError&gt;</code>, with `result.value` of type <code>[DescribeCertificateResponse](src/models/describe-certificate-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCertificates(request?: Certificates.ListCertificatesRequest, options?: RequestOptions): ApiPromise&lt;ListCertificatesResponse, Certificates.ListCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the certificates registered in your Amazon Web Services account.

The results are paginated with a default page size of 25. You can use the returned marker to retrieve additional results.

Requires permission to access the ListCertificates action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificates.listCertificates();
  // TODO: Handle 'response' of type ListCertificatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Certificates.ListCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates.listCertificates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCertificatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pageSize?</code> | <code>number</code> | The result page size. |
| <code>marker?</code> | <code>string</code> | The marker for the next set of results. |
| <code>isAscendingOrder?</code> | <code>boolean</code> | Specifies the order for results. If True, the results are returned in ascending order, based on the creation date. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.listCertificates(request)`

- **OnSuccess**: <code>[ListCertificatesResponse](src/models/list-certificates-response.ts)</code>
- **OnError**: throws <code>[Certificates.ListCertificatesError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.listCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCertificatesResponse, Certificates.ListCertificatesError&gt;</code>, with `result.value` of type <code>[ListCertificatesResponse](src/models/list-certificates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCertificate(request: Certificates.UpdateCertificateRequest, options?: RequestOptions): ApiPromise&lt;undefined, Certificates.UpdateCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the status of the specified certificate. This operation is idempotent.

Requires permission to access the UpdateCertificate action.

Certificates must be in the ACTIVE state to authenticate devices that use a certificate to connect to IoT.

Within a few minutes of updating a certificate from the ACTIVE state to any other state, IoT disconnects all devices that used that certificate to connect. Devices cannot use a certificate that is not in the ACTIVE state to reconnect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.certificates.updateCertificate({
    certificateId: "some example string",
    newStatus: CertificateStatus.Active,
  });
} catch (err) {
  // TODO: Handle 'err' of type Certificates.UpdateCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificates
  .updateCertificate({ certificateId: "some example string", newStatus: CertificateStatus.Active })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>certificateId</code> | <code>string</code> | The ID of the certificate. (The last part of the certificate ARN contains the certificate ID.) |
| <code>newStatus</code> | <code>[CertificateStatus](src/models/certificate-status.ts)</code> | <p>The new status.</p> <p> <b>Note:</b> Setting the status to PENDING_TRANSFER or PENDING_ACTIVATION will result in an exception being thrown. PENDING_TRANSFER and PENDING_ACTIVATION are statuses used internally by IoT. They are not intended for developer use.</p> <p> <b>Note:</b> The status value REGISTER_INACTIVE is deprecated and should not be used.</p> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificates.updateCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Certificates.UpdateCertificateError](src/resources/certificates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificates.updateCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Certificates.UpdateCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CertificatesByCa

> Source: [CertificatesByCa](src/resources/certificates-by-ca.ts)

<details>
<summary><code>listCertificatesByCa(request: CertificatesByCa.ListCertificatesByCaRequest, options?: RequestOptions): ApiPromise&lt;ListCertificatesByCaResponse, CertificatesByCa.ListCertificatesByCaError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the device certificates signed by the specified CA certificate.

Requires permission to access the ListCertificatesByCA action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificatesByCa.listCertificatesByCa({
    caCertificateId: "some example string",
  });
  // TODO: Handle 'response' of type ListCertificatesByCaResponse
} catch (err) {
  // TODO: Handle 'err' of type CertificatesByCa.ListCertificatesByCaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificatesByCa
  .listCertificatesByCa({ caCertificateId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCertificatesByCaResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>caCertificateId</code> | <code>string</code> | The ID of the CA certificate. This operation will list all registered device certificate that were signed by this CA certificate. |
| <code>pageSize?</code> | <code>number</code> | The result page size. |
| <code>marker?</code> | <code>string</code> | The marker for the next set of results. |
| <code>isAscendingOrder?</code> | <code>boolean</code> | Specifies the order for results. If True, the results are returned in ascending order, based on the creation date. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificatesByCa.listCertificatesByCa(request)`

- **OnSuccess**: <code>[ListCertificatesByCaResponse](src/models/list-certificates-by-ca-response.ts)</code>
- **OnError**: throws <code>[CertificatesByCa.ListCertificatesByCaError](src/resources/certificates-by-ca.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificatesByCa.listCertificatesByCa(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCertificatesByCaResponse, CertificatesByCa.ListCertificatesByCaError&gt;</code>, with `result.value` of type <code>[ListCertificatesByCaResponse](src/models/list-certificates-by-ca-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CertificatesOutGoing

> Source: [CertificatesOutGoing](src/resources/certificates-out-going.ts)

<details>
<summary><code>listOutgoingCertificates(request?: CertificatesOutGoing.ListOutgoingCertificatesRequest, options?: RequestOptions): ApiPromise&lt;ListOutgoingCertificatesResponse, CertificatesOutGoing.ListOutgoingCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists certificates that are being transferred but not yet accepted.

Requires permission to access the ListOutgoingCertificates action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificatesOutGoing.listOutgoingCertificates();
  // TODO: Handle 'response' of type ListOutgoingCertificatesResponse
} catch (err) {
  // TODO: Handle 'err' of type CertificatesOutGoing.ListOutgoingCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificatesOutGoing.listOutgoingCertificates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOutgoingCertificatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pageSize?</code> | <code>number</code> | The result page size. |
| <code>marker?</code> | <code>string</code> | The marker for the next set of results. |
| <code>isAscendingOrder?</code> | <code>boolean</code> | Specifies the order for results. If True, the results are returned in ascending order, based on the creation date. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificatesOutGoing.listOutgoingCertificates(request)`

- **OnSuccess**: <code>[ListOutgoingCertificatesResponse](src/models/list-outgoing-certificates-response.ts)</code>
- **OnError**: throws <code>[CertificatesOutGoing.ListOutgoingCertificatesError](src/resources/certificates-out-going.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificatesOutGoing.listOutgoingCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOutgoingCertificatesResponse, CertificatesOutGoing.ListOutgoingCertificatesError&gt;</code>, with `result.value` of type <code>[ListOutgoingCertificatesResponse](src/models/list-outgoing-certificates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Confirmdestination

> Source: [Confirmdestination](src/resources/confirmdestination.ts)

<details>
<summary><code>confirmTopicRuleDestination(request: Confirmdestination.ConfirmTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Confirmdestination.ConfirmTopicRuleDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Confirms a topic rule destination. When you create a rule requiring a destination, IoT sends a confirmation message to the endpoint or base address you specify. The message includes a token which you pass back when calling ConfirmTopicRuleDestination to confirm that you own or have access to the endpoint.

Requires permission to access the ConfirmTopicRuleDestination action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.confirmdestination.confirmTopicRuleDestination({
    confirmationToken: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Confirmdestination.ConfirmTopicRuleDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.confirmdestination
  .confirmTopicRuleDestination({ confirmationToken: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>confirmationToken</code> | <code>string</code> | The token used to confirm ownership or access to the topic rule confirmation URL. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.confirmdestination.confirmTopicRuleDestination(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Confirmdestination.ConfirmTopicRuleDestinationError](src/resources/confirmdestination.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.confirmdestination.confirmTopicRuleDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Confirmdestination.ConfirmTopicRuleDestinationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CustomMetric

> Source: [CustomMetric](src/resources/custom-metric.ts)

<details>
<summary><code>createCustomMetric(request: CustomMetric.CreateCustomMetricRequest, options?: RequestOptions): ApiPromise&lt;CreateCustomMetricResponse, CustomMetric.CreateCustomMetricError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this API to define a Custom Metric published by your devices to Device Defender.

Requires permission to access the CreateCustomMetric action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customMetric.createCustomMetric({
    metricName: "some example string",
    body: { metricType: MetricType.StringList, clientRequestToken: "some example string" },
  });
  // TODO: Handle 'response' of type CreateCustomMetricResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomMetric.CreateCustomMetricError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customMetric
  .createCustomMetric({
    metricName: "some example string",
    body: { metricType: MetricType.StringList, clientRequestToken: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCustomMetricResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>metricName</code> | <code>string</code> | The name of the custom metric. This will be used in the metric report submitted from the device/thing. The name can't begin with <code>aws:</code>. You can't change the name after you define it. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[CustomMetricRequest](src/models/custom-metric-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customMetric.createCustomMetric(request)`

- **OnSuccess**: <code>[CreateCustomMetricResponse](src/models/create-custom-metric-response.ts)</code>
- **OnError**: throws <code>[CustomMetric.CreateCustomMetricError](src/resources/custom-metric.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customMetric.createCustomMetric(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCustomMetricResponse, CustomMetric.CreateCustomMetricError&gt;</code>, with `result.value` of type <code>[CreateCustomMetricResponse](src/models/create-custom-metric-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCustomMetric(request: CustomMetric.DeleteCustomMetricRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomMetric.DeleteCustomMetricError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Device Defender detect custom metric.

Requires permission to access the DeleteCustomMetric action.

Before you can delete a custom metric, you must first remove the custom metric from all security profiles it's a part of. The security profile associated with the custom metric can be found using the ListSecurityProfiles API with metricName set to your custom metric name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customMetric.deleteCustomMetric({ metricName: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomMetric.DeleteCustomMetricError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customMetric
  .deleteCustomMetric({ metricName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>metricName</code> | <code>string</code> | The name of the custom metric. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customMetric.deleteCustomMetric(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomMetric.DeleteCustomMetricError](src/resources/custom-metric.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customMetric.deleteCustomMetric(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomMetric.DeleteCustomMetricError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCustomMetric(request: CustomMetric.DescribeCustomMetricRequest, options?: RequestOptions): ApiPromise&lt;DescribeCustomMetricResponse, CustomMetric.DescribeCustomMetricError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a Device Defender detect custom metric.

Requires permission to access the DescribeCustomMetric action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customMetric.describeCustomMetric({ metricName: "some example string" });
  // TODO: Handle 'response' of type DescribeCustomMetricResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomMetric.DescribeCustomMetricError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customMetric
  .describeCustomMetric({ metricName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeCustomMetricResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>metricName</code> | <code>string</code> | The name of the custom metric. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customMetric.describeCustomMetric(request)`

- **OnSuccess**: <code>[DescribeCustomMetricResponse](src/models/describe-custom-metric-response.ts)</code>
- **OnError**: throws <code>[CustomMetric.DescribeCustomMetricError](src/resources/custom-metric.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customMetric.describeCustomMetric(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeCustomMetricResponse, CustomMetric.DescribeCustomMetricError&gt;</code>, with `result.value` of type <code>[DescribeCustomMetricResponse](src/models/describe-custom-metric-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCustomMetric(request: CustomMetric.UpdateCustomMetricRequest, options?: RequestOptions): ApiPromise&lt;UpdateCustomMetricResponse, CustomMetric.UpdateCustomMetricError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a Device Defender detect custom metric.

Requires permission to access the UpdateCustomMetric action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customMetric.updateCustomMetric({
    metricName: "some example string",
    body: { displayName: "some example string" },
  });
  // TODO: Handle 'response' of type UpdateCustomMetricResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomMetric.UpdateCustomMetricError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customMetric
  .updateCustomMetric({ metricName: "some example string", body: { displayName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateCustomMetricResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>metricName</code> | <code>string</code> | The name of the custom metric. Cannot be updated. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[CustomMetricRequestUpdateCustomMetric](src/models/custom-metric-request-update-custom-metric.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customMetric.updateCustomMetric(request)`

- **OnSuccess**: <code>[UpdateCustomMetricResponse](src/models/update-custom-metric-response.ts)</code>
- **OnError**: throws <code>[CustomMetric.UpdateCustomMetricError](src/resources/custom-metric.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customMetric.updateCustomMetric(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateCustomMetricResponse, CustomMetric.UpdateCustomMetricError&gt;</code>, with `result.value` of type <code>[UpdateCustomMetricResponse](src/models/update-custom-metric-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CustomMetrics

> Source: [CustomMetrics](src/resources/custom-metrics.ts)

<details>
<summary><code>listCustomMetrics(request?: CustomMetrics.ListCustomMetricsRequest, options?: RequestOptions): ApiPromise&lt;ListCustomMetricsResponse, CustomMetrics.ListCustomMetricsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your Device Defender detect custom metrics.

Requires permission to access the ListCustomMetrics action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customMetrics.listCustomMetrics();
  // TODO: Handle 'response' of type ListCustomMetricsResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomMetrics.ListCustomMetricsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customMetrics.listCustomMetrics().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCustomMetricsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. The default is 25. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customMetrics.listCustomMetrics(request)`

- **OnSuccess**: <code>[ListCustomMetricsResponse](src/models/list-custom-metrics-response.ts)</code>
- **OnError**: throws <code>[CustomMetrics.ListCustomMetricsError](src/resources/custom-metrics.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customMetrics.listCustomMetrics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCustomMetricsResponse, CustomMetrics.ListCustomMetricsError&gt;</code>, with `result.value` of type <code>[ListCustomMetricsResponse](src/models/list-custom-metrics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DefaultAuthorizer

> Source: [DefaultAuthorizer](src/resources/default-authorizer.ts)

<details>
<summary><code>clearDefaultAuthorizer(request?: DefaultAuthorizer.ClearDefaultAuthorizerRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, DefaultAuthorizer.ClearDefaultAuthorizerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Clears the default authorizer.

Requires permission to access the ClearDefaultAuthorizer action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.defaultAuthorizer.clearDefaultAuthorizer();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type DefaultAuthorizer.ClearDefaultAuthorizerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.defaultAuthorizer.clearDefaultAuthorizer().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.defaultAuthorizer.clearDefaultAuthorizer(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[DefaultAuthorizer.ClearDefaultAuthorizerError](src/resources/default-authorizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.defaultAuthorizer.clearDefaultAuthorizer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, DefaultAuthorizer.ClearDefaultAuthorizerError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDefaultAuthorizer(request?: DefaultAuthorizer.DescribeDefaultAuthorizerRequest, options?: RequestOptions): ApiPromise&lt;DescribeDefaultAuthorizerResponse, DefaultAuthorizer.DescribeDefaultAuthorizerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the default authorizer.

Requires permission to access the DescribeDefaultAuthorizer action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.defaultAuthorizer.describeDefaultAuthorizer();
  // TODO: Handle 'response' of type DescribeDefaultAuthorizerResponse
} catch (err) {
  // TODO: Handle 'err' of type DefaultAuthorizer.DescribeDefaultAuthorizerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.defaultAuthorizer.describeDefaultAuthorizer().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDefaultAuthorizerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.defaultAuthorizer.describeDefaultAuthorizer(request)`

- **OnSuccess**: <code>[DescribeDefaultAuthorizerResponse](src/models/describe-default-authorizer-response.ts)</code>
- **OnError**: throws <code>[DefaultAuthorizer.DescribeDefaultAuthorizerError](src/resources/default-authorizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.defaultAuthorizer.describeDefaultAuthorizer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDefaultAuthorizerResponse, DefaultAuthorizer.DescribeDefaultAuthorizerError&gt;</code>, with `result.value` of type <code>[DescribeDefaultAuthorizerResponse](src/models/describe-default-authorizer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setDefaultAuthorizer(request: DefaultAuthorizer.SetDefaultAuthorizerRequest, options?: RequestOptions): ApiPromise&lt;SetDefaultAuthorizerResponse, DefaultAuthorizer.SetDefaultAuthorizerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the default authorizer. This will be used if a websocket connection is made without specifying an authorizer.

Requires permission to access the SetDefaultAuthorizer action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.defaultAuthorizer.setDefaultAuthorizer({
    body: { authorizerName: "some example string" },
  });
  // TODO: Handle 'response' of type SetDefaultAuthorizerResponse
} catch (err) {
  // TODO: Handle 'err' of type DefaultAuthorizer.SetDefaultAuthorizerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.defaultAuthorizer
  .setDefaultAuthorizer({ body: { authorizerName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SetDefaultAuthorizerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[DefaultAuthorizerRequest](src/models/default-authorizer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.defaultAuthorizer.setDefaultAuthorizer(request)`

- **OnSuccess**: <code>[SetDefaultAuthorizerResponse](src/models/set-default-authorizer-response.ts)</code>
- **OnError**: throws <code>[DefaultAuthorizer.SetDefaultAuthorizerError](src/resources/default-authorizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.defaultAuthorizer.setDefaultAuthorizer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SetDefaultAuthorizerResponse, DefaultAuthorizer.SetDefaultAuthorizerError&gt;</code>, with `result.value` of type <code>[SetDefaultAuthorizerResponse](src/models/set-default-authorizer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Destinations

> Source: [Destinations](src/resources/destinations.ts)

<details>
<summary><code>createTopicRuleDestination(request: Destinations.CreateTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise&lt;CreateTopicRuleDestinationResponse, Destinations.CreateTopicRuleDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a topic rule destination. The destination must be confirmed prior to use.

Requires permission to access the CreateTopicRuleDestination action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.destinations.createTopicRuleDestination({
    body: { destinationConfiguration: {} },
  });
  // TODO: Handle 'response' of type CreateTopicRuleDestinationResponse
} catch (err) {
  // TODO: Handle 'err' of type Destinations.CreateTopicRuleDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinations
  .createTopicRuleDestination({ body: { destinationConfiguration: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateTopicRuleDestinationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[DestinationsRequest](src/models/destinations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinations.createTopicRuleDestination(request)`

- **OnSuccess**: <code>[CreateTopicRuleDestinationResponse](src/models/create-topic-rule-destination-response.ts)</code>
- **OnError**: throws <code>[Destinations.CreateTopicRuleDestinationError](src/resources/destinations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinations.createTopicRuleDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateTopicRuleDestinationResponse, Destinations.CreateTopicRuleDestinationError&gt;</code>, with `result.value` of type <code>[CreateTopicRuleDestinationResponse](src/models/create-topic-rule-destination-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTopicRuleDestination(request: Destinations.DeleteTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Destinations.DeleteTopicRuleDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a topic rule destination.

Requires permission to access the DeleteTopicRuleDestination action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.destinations.deleteTopicRuleDestination({ arn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Destinations.DeleteTopicRuleDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinations
  .deleteTopicRuleDestination({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The ARN of the topic rule destination to delete. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinations.deleteTopicRuleDestination(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Destinations.DeleteTopicRuleDestinationError](src/resources/destinations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinations.deleteTopicRuleDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Destinations.DeleteTopicRuleDestinationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTopicRuleDestination(request: Destinations.GetTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise&lt;GetTopicRuleDestinationResponse, Destinations.GetTopicRuleDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a topic rule destination.

Requires permission to access the GetTopicRuleDestination action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.destinations.getTopicRuleDestination({ arn: "some example string" });
  // TODO: Handle 'response' of type GetTopicRuleDestinationResponse
} catch (err) {
  // TODO: Handle 'err' of type Destinations.GetTopicRuleDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinations
  .getTopicRuleDestination({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTopicRuleDestinationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The ARN of the topic rule destination. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinations.getTopicRuleDestination(request)`

- **OnSuccess**: <code>[GetTopicRuleDestinationResponse](src/models/get-topic-rule-destination-response.ts)</code>
- **OnError**: throws <code>[Destinations.GetTopicRuleDestinationError](src/resources/destinations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinations.getTopicRuleDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTopicRuleDestinationResponse, Destinations.GetTopicRuleDestinationError&gt;</code>, with `result.value` of type <code>[GetTopicRuleDestinationResponse](src/models/get-topic-rule-destination-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTopicRuleDestinations(request?: Destinations.ListTopicRuleDestinationsRequest, options?: RequestOptions): ApiPromise&lt;ListTopicRuleDestinationsResponse, Destinations.ListTopicRuleDestinationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the topic rule destinations in your Amazon Web Services account.

Requires permission to access the ListTopicRuleDestinations action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.destinations.listTopicRuleDestinations();
  // TODO: Handle 'response' of type ListTopicRuleDestinationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Destinations.ListTopicRuleDestinationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinations.listTopicRuleDestinations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTopicRuleDestinationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinations.listTopicRuleDestinations(request)`

- **OnSuccess**: <code>[ListTopicRuleDestinationsResponse](src/models/list-topic-rule-destinations-response.ts)</code>
- **OnError**: throws <code>[Destinations.ListTopicRuleDestinationsError](src/resources/destinations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinations.listTopicRuleDestinations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTopicRuleDestinationsResponse, Destinations.ListTopicRuleDestinationsError&gt;</code>, with `result.value` of type <code>[ListTopicRuleDestinationsResponse](src/models/list-topic-rule-destinations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTopicRuleDestination(request: Destinations.UpdateTopicRuleDestinationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Destinations.UpdateTopicRuleDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a topic rule destination. You use this to change the status, endpoint URL, or confirmation URL of the destination.

Requires permission to access the UpdateTopicRuleDestination action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.destinations.updateTopicRuleDestination({
    body: { arn: "some example string", status: StatusAwsIoTDestinationsApi.Enabled },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Destinations.UpdateTopicRuleDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinations
  .updateTopicRuleDestination({
    body: { arn: "some example string", status: StatusAwsIoTDestinationsApi.Enabled },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[DestinationsRequestUpdateTopicRuleDestination](src/models/destinations-request-update-topic-rule-destination.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinations.updateTopicRuleDestination(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Destinations.UpdateTopicRuleDestinationError](src/resources/destinations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinations.updateTopicRuleDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Destinations.UpdateTopicRuleDestinationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Detect

> Source: [Detect](src/resources/detect.ts)

<details>
<summary><code>cancelDetectMitigationActionsTask(request: Detect.CancelDetectMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detect.CancelDetectMitigationActionsTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a Device Defender ML Detect mitigation action.

Requires permission to access the CancelDetectMitigationActionsTask action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detect.cancelDetectMitigationActionsTask({ taskId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detect.CancelDetectMitigationActionsTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detect
  .cancelDetectMitigationActionsTask({ taskId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | The unique identifier of the task. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detect.cancelDetectMitigationActionsTask(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detect.CancelDetectMitigationActionsTaskError](src/resources/detect.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detect.cancelDetectMitigationActionsTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detect.CancelDetectMitigationActionsTaskError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDetectMitigationActionsTask(request: Detect.DescribeDetectMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise&lt;DescribeDetectMitigationActionsTaskResponse, Detect.DescribeDetectMitigationActionsTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a Device Defender ML Detect mitigation action.

Requires permission to access the DescribeDetectMitigationActionsTask action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detect.describeDetectMitigationActionsTask({ taskId: "some example string" });
  // TODO: Handle 'response' of type DescribeDetectMitigationActionsTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Detect.DescribeDetectMitigationActionsTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detect
  .describeDetectMitigationActionsTask({ taskId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDetectMitigationActionsTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | The unique identifier of the task. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detect.describeDetectMitigationActionsTask(request)`

- **OnSuccess**: <code>[DescribeDetectMitigationActionsTaskResponse](src/models/describe-detect-mitigation-actions-task-response.ts)</code>
- **OnError**: throws <code>[Detect.DescribeDetectMitigationActionsTaskError](src/resources/detect.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detect.describeDetectMitigationActionsTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDetectMitigationActionsTaskResponse, Detect.DescribeDetectMitigationActionsTaskError&gt;</code>, with `result.value` of type <code>[DescribeDetectMitigationActionsTaskResponse](src/models/describe-detect-mitigation-actions-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDetectMitigationActionsExecutions(request?: Detect.ListDetectMitigationActionsExecutionsRequest, options?: RequestOptions): ApiPromise&lt;ListDetectMitigationActionsExecutionsResponse, Detect.ListDetectMitigationActionsExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists mitigation actions executions for a Device Defender ML Detect Security Profile.

Requires permission to access the ListDetectMitigationActionsExecutions action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detect.listDetectMitigationActionsExecutions();
  // TODO: Handle 'response' of type ListDetectMitigationActionsExecutionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Detect.ListDetectMitigationActionsExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detect.listDetectMitigationActionsExecutions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDetectMitigationActionsExecutionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId?</code> | <code>string</code> | The unique identifier of the task. |
| <code>violationId?</code> | <code>string</code> | The unique identifier of the violation. |
| <code>thingName?</code> | <code>string</code> | The name of the thing whose mitigation actions are listed. |
| <code>startTime?</code> | <code>Date</code> (date-time) | A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both. |
| <code>endTime?</code> | <code>Date</code> (date-time) | The end of the time period for which ML Detect mitigation actions executions are returned. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. The default is 25. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detect.listDetectMitigationActionsExecutions(request)`

- **OnSuccess**: <code>[ListDetectMitigationActionsExecutionsResponse](src/models/list-detect-mitigation-actions-executions-response.ts)</code>
- **OnError**: throws <code>[Detect.ListDetectMitigationActionsExecutionsError](src/resources/detect.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detect.listDetectMitigationActionsExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDetectMitigationActionsExecutionsResponse, Detect.ListDetectMitigationActionsExecutionsError&gt;</code>, with `result.value` of type <code>[ListDetectMitigationActionsExecutionsResponse](src/models/list-detect-mitigation-actions-executions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDetectMitigationActionsTasks(request: Detect.ListDetectMitigationActionsTasksRequest, options?: RequestOptions): ApiPromise&lt;ListDetectMitigationActionsTasksResponse, Detect.ListDetectMitigationActionsTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List of Device Defender ML Detect mitigation actions tasks.

Requires permission to access the ListDetectMitigationActionsTasks action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detect.listDetectMitigationActionsTasks({
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  });
  // TODO: Handle 'response' of type ListDetectMitigationActionsTasksResponse
} catch (err) {
  // TODO: Handle 'err' of type Detect.ListDetectMitigationActionsTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detect
  .listDetectMitigationActionsTasks({
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDetectMitigationActionsTasksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startTime</code> | <code>Date</code> (date-time) | A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both. |
| <code>endTime</code> | <code>Date</code> (date-time) | The end of the time period for which ML Detect mitigation actions tasks are returned. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. The default is 25. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detect.listDetectMitigationActionsTasks(request)`

- **OnSuccess**: <code>[ListDetectMitigationActionsTasksResponse](src/models/list-detect-mitigation-actions-tasks-response.ts)</code>
- **OnError**: throws <code>[Detect.ListDetectMitigationActionsTasksError](src/resources/detect.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detect.listDetectMitigationActionsTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDetectMitigationActionsTasksResponse, Detect.ListDetectMitigationActionsTasksError&gt;</code>, with `result.value` of type <code>[ListDetectMitigationActionsTasksResponse](src/models/list-detect-mitigation-actions-tasks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDetectMitigationActionsTask(request: Detect.StartDetectMitigationActionsTaskRequest, options?: RequestOptions): ApiPromise&lt;StartDetectMitigationActionsTaskResponse, Detect.StartDetectMitigationActionsTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a Device Defender ML Detect mitigation actions task.

Requires permission to access the StartDetectMitigationActionsTask action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detect.startDetectMitigationActionsTask({
    taskId: "some example string",
    body: { target: {}, actions: ["some example string"], clientRequestToken: "some example string" },
  });
  // TODO: Handle 'response' of type StartDetectMitigationActionsTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Detect.StartDetectMitigationActionsTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detect
  .startDetectMitigationActionsTask({
    taskId: "some example string",
    body: { target: {}, actions: ["some example string"], clientRequestToken: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartDetectMitigationActionsTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | The unique identifier of the task. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[DetectMitigationactionsTasksRequest](src/models/detect-mitigationactions-tasks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detect.startDetectMitigationActionsTask(request)`

- **OnSuccess**: <code>[StartDetectMitigationActionsTaskResponse](src/models/start-detect-mitigation-actions-task-response.ts)</code>
- **OnError**: throws <code>[Detect.StartDetectMitigationActionsTaskError](src/resources/detect.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detect.startDetectMitigationActionsTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartDetectMitigationActionsTaskResponse, Detect.StartDetectMitigationActionsTaskError&gt;</code>, with `result.value` of type <code>[StartDetectMitigationActionsTaskResponse](src/models/start-detect-mitigation-actions-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Dimensions

> Source: [Dimensions](src/resources/dimensions.ts)

<details>
<summary><code>createDimension(request: Dimensions.CreateDimensionRequest, options?: RequestOptions): ApiPromise&lt;CreateDimensionResponse, Dimensions.CreateDimensionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a dimension that you can use to limit the scope of a metric used in a security profile for IoT Device Defender. For example, using a TOPIC_FILTER dimension, you can narrow down the scope of the metric only to MQTT topics whose name match the pattern specified in the dimension.

Requires permission to access the CreateDimension action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dimensions.createDimension({
    name: "some example string",
    body: { stringValues: ["some example string"], clientRequestToken: "some example string" },
  });
  // TODO: Handle 'response' of type CreateDimensionResponse
} catch (err) {
  // TODO: Handle 'err' of type Dimensions.CreateDimensionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dimensions
  .createDimension({
    name: "some example string",
    body: { stringValues: ["some example string"], clientRequestToken: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDimensionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | A unique identifier for the dimension. Choose something that describes the type and value to make it easy to remember what it does. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[DimensionsRequest](src/models/dimensions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dimensions.createDimension(request)`

- **OnSuccess**: <code>[CreateDimensionResponse](src/models/create-dimension-response.ts)</code>
- **OnError**: throws <code>[Dimensions.CreateDimensionError](src/resources/dimensions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dimensions.createDimension(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDimensionResponse, Dimensions.CreateDimensionError&gt;</code>, with `result.value` of type <code>[CreateDimensionResponse](src/models/create-dimension-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDimension(request: Dimensions.DeleteDimensionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Dimensions.DeleteDimensionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified dimension from your Amazon Web Services accounts.

Requires permission to access the DeleteDimension action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dimensions.deleteDimension({ name: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Dimensions.DeleteDimensionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dimensions.deleteDimension({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The unique identifier for the dimension that you want to delete. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dimensions.deleteDimension(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Dimensions.DeleteDimensionError](src/resources/dimensions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dimensions.deleteDimension(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Dimensions.DeleteDimensionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDimension(request: Dimensions.DescribeDimensionRequest, options?: RequestOptions): ApiPromise&lt;DescribeDimensionResponse, Dimensions.DescribeDimensionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides details about a dimension that is defined in your Amazon Web Services accounts.

Requires permission to access the DescribeDimension action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dimensions.describeDimension({ name: "some example string" });
  // TODO: Handle 'response' of type DescribeDimensionResponse
} catch (err) {
  // TODO: Handle 'err' of type Dimensions.DescribeDimensionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dimensions.describeDimension({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDimensionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The unique identifier for the dimension. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dimensions.describeDimension(request)`

- **OnSuccess**: <code>[DescribeDimensionResponse](src/models/describe-dimension-response.ts)</code>
- **OnError**: throws <code>[Dimensions.DescribeDimensionError](src/resources/dimensions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dimensions.describeDimension(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDimensionResponse, Dimensions.DescribeDimensionError&gt;</code>, with `result.value` of type <code>[DescribeDimensionResponse](src/models/describe-dimension-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDimensions(request?: Dimensions.ListDimensionsRequest, options?: RequestOptions): ApiPromise&lt;ListDimensionsResponse, Dimensions.ListDimensionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the set of dimensions that are defined for your Amazon Web Services accounts.

Requires permission to access the ListDimensions action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dimensions.listDimensions();
  // TODO: Handle 'response' of type ListDimensionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Dimensions.ListDimensionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dimensions.listDimensions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDimensionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to retrieve at one time. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dimensions.listDimensions(request)`

- **OnSuccess**: <code>[ListDimensionsResponse](src/models/list-dimensions-response.ts)</code>
- **OnError**: throws <code>[Dimensions.ListDimensionsError](src/resources/dimensions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dimensions.listDimensions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDimensionsResponse, Dimensions.ListDimensionsError&gt;</code>, with `result.value` of type <code>[ListDimensionsResponse](src/models/list-dimensions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDimension(request: Dimensions.UpdateDimensionRequest, options?: RequestOptions): ApiPromise&lt;UpdateDimensionResponse, Dimensions.UpdateDimensionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the definition for a dimension. You cannot change the type of a dimension after it is created (you can delete it and recreate it).

Requires permission to access the UpdateDimension action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dimensions.updateDimension({
    name: "some example string",
    body: { stringValues: ["some example string"] },
  });
  // TODO: Handle 'response' of type UpdateDimensionResponse
} catch (err) {
  // TODO: Handle 'err' of type Dimensions.UpdateDimensionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dimensions
  .updateDimension({ name: "some example string", body: { stringValues: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDimensionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | A unique identifier for the dimension. Choose something that describes the type and value to make it easy to remember what it does. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[DimensionsRequestUpdateDimension](src/models/dimensions-request-update-dimension.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dimensions.updateDimension(request)`

- **OnSuccess**: <code>[UpdateDimensionResponse](src/models/update-dimension-response.ts)</code>
- **OnError**: throws <code>[Dimensions.UpdateDimensionError](src/resources/dimensions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dimensions.updateDimension(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDimensionResponse, Dimensions.UpdateDimensionError&gt;</code>, with `result.value` of type <code>[UpdateDimensionResponse](src/models/update-dimension-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DomainConfigurations

> Source: [DomainConfigurations](src/resources/domain-configurations.ts)

<details>
<summary><code>createDomainConfiguration(request: DomainConfigurations.CreateDomainConfigurationRequest, options?: RequestOptions): ApiPromise&lt;CreateDomainConfigurationResponse, DomainConfigurations.CreateDomainConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a domain configuration.

Requires permission to access the CreateDomainConfiguration action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainConfigurations.createDomainConfiguration({
    domainConfigurationName: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type CreateDomainConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type DomainConfigurations.CreateDomainConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainConfigurations
  .createDomainConfiguration({ domainConfigurationName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDomainConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainConfigurationName</code> | <code>string</code> | The name of the domain configuration. This value must be unique to a region. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[DomainConfigurationsRequest](src/models/domain-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainConfigurations.createDomainConfiguration(request)`

- **OnSuccess**: <code>[CreateDomainConfigurationResponse](src/models/create-domain-configuration-response.ts)</code>
- **OnError**: throws <code>[DomainConfigurations.CreateDomainConfigurationError](src/resources/domain-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainConfigurations.createDomainConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDomainConfigurationResponse, DomainConfigurations.CreateDomainConfigurationError&gt;</code>, with `result.value` of type <code>[CreateDomainConfigurationResponse](src/models/create-domain-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDomainConfiguration(request: DomainConfigurations.DeleteDomainConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, DomainConfigurations.DeleteDomainConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified domain configuration.

Requires permission to access the DeleteDomainConfiguration action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainConfigurations.deleteDomainConfiguration({
    domainConfigurationName: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type DomainConfigurations.DeleteDomainConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainConfigurations
  .deleteDomainConfiguration({ domainConfigurationName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainConfigurationName</code> | <code>string</code> | The name of the domain configuration to be deleted. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainConfigurations.deleteDomainConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[DomainConfigurations.DeleteDomainConfigurationError](src/resources/domain-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainConfigurations.deleteDomainConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, DomainConfigurations.DeleteDomainConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDomainConfiguration(request: DomainConfigurations.DescribeDomainConfigurationRequest, options?: RequestOptions): ApiPromise&lt;DescribeDomainConfigurationResponse, DomainConfigurations.DescribeDomainConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about a domain configuration.

Requires permission to access the DescribeDomainConfiguration action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainConfigurations.describeDomainConfiguration({
    domainConfigurationName: "some example string",
  });
  // TODO: Handle 'response' of type DescribeDomainConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type DomainConfigurations.DescribeDomainConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainConfigurations
  .describeDomainConfiguration({ domainConfigurationName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDomainConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainConfigurationName</code> | <code>string</code> | The name of the domain configuration. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainConfigurations.describeDomainConfiguration(request)`

- **OnSuccess**: <code>[DescribeDomainConfigurationResponse](src/models/describe-domain-configuration-response.ts)</code>
- **OnError**: throws <code>[DomainConfigurations.DescribeDomainConfigurationError](src/resources/domain-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainConfigurations.describeDomainConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDomainConfigurationResponse, DomainConfigurations.DescribeDomainConfigurationError&gt;</code>, with `result.value` of type <code>[DescribeDomainConfigurationResponse](src/models/describe-domain-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDomainConfigurations(request?: DomainConfigurations.ListDomainConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;ListDomainConfigurationsResponse, DomainConfigurations.ListDomainConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of domain configurations for the user. This list is sorted alphabetically by domain configuration name.

Requires permission to access the ListDomainConfigurations action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainConfigurations.listDomainConfigurations();
  // TODO: Handle 'response' of type ListDomainConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type DomainConfigurations.ListDomainConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainConfigurations.listDomainConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDomainConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>marker?</code> | <code>string</code> | The marker for the next set of results. |
| <code>pageSize?</code> | <code>number</code> | The result page size. |
| <code>serviceType?</code> | <code>[ServiceType](src/models/service-type.ts)</code> | The type of service delivered by the endpoint. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainConfigurations.listDomainConfigurations(request)`

- **OnSuccess**: <code>[ListDomainConfigurationsResponse](src/models/list-domain-configurations-response.ts)</code>
- **OnError**: throws <code>[DomainConfigurations.ListDomainConfigurationsError](src/resources/domain-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainConfigurations.listDomainConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDomainConfigurationsResponse, DomainConfigurations.ListDomainConfigurationsError&gt;</code>, with `result.value` of type <code>[ListDomainConfigurationsResponse](src/models/list-domain-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDomainConfiguration(request: DomainConfigurations.UpdateDomainConfigurationRequest, options?: RequestOptions): ApiPromise&lt;UpdateDomainConfigurationResponse, DomainConfigurations.UpdateDomainConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates values stored in the domain configuration. Domain configurations for default endpoints can't be updated.

Requires permission to access the UpdateDomainConfiguration action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domainConfigurations.updateDomainConfiguration({
    domainConfigurationName: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type UpdateDomainConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type DomainConfigurations.UpdateDomainConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domainConfigurations
  .updateDomainConfiguration({ domainConfigurationName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDomainConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainConfigurationName</code> | <code>string</code> | The name of the domain configuration to be updated. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[DomainConfigurationsRequestUpdateDomainConfiguration](src/models/domain-configurations-request-update-domain-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domainConfigurations.updateDomainConfiguration(request)`

- **OnSuccess**: <code>[UpdateDomainConfigurationResponse](src/models/update-domain-configuration-response.ts)</code>
- **OnError**: throws <code>[DomainConfigurations.UpdateDomainConfigurationError](src/resources/domain-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domainConfigurations.updateDomainConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDomainConfigurationResponse, DomainConfigurations.UpdateDomainConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateDomainConfigurationResponse](src/models/update-domain-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DynamicThingGroups

> Source: [DynamicThingGroups](src/resources/dynamic-thing-groups.ts)

<details>
<summary><code>createDynamicThingGroup(request: DynamicThingGroups.CreateDynamicThingGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateDynamicThingGroupResponse, DynamicThingGroups.CreateDynamicThingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a dynamic thing group.

Requires permission to access the CreateDynamicThingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dynamicThingGroups.createDynamicThingGroup({
    thingGroupName: "some example string",
    body: { queryString: "some example string" },
  });
  // TODO: Handle 'response' of type CreateDynamicThingGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type DynamicThingGroups.CreateDynamicThingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dynamicThingGroups
  .createDynamicThingGroup({
    thingGroupName: "some example string",
    body: { queryString: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDynamicThingGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingGroupName</code> | <code>string</code> | The dynamic thing group name to create. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[DynamicThingGroupsRequest](src/models/dynamic-thing-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dynamicThingGroups.createDynamicThingGroup(request)`

- **OnSuccess**: <code>[CreateDynamicThingGroupResponse](src/models/create-dynamic-thing-group-response.ts)</code>
- **OnError**: throws <code>[DynamicThingGroups.CreateDynamicThingGroupError](src/resources/dynamic-thing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dynamicThingGroups.createDynamicThingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDynamicThingGroupResponse, DynamicThingGroups.CreateDynamicThingGroupError&gt;</code>, with `result.value` of type <code>[CreateDynamicThingGroupResponse](src/models/create-dynamic-thing-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDynamicThingGroup(request: DynamicThingGroups.DeleteDynamicThingGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, DynamicThingGroups.DeleteDynamicThingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a dynamic thing group.

Requires permission to access the DeleteDynamicThingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dynamicThingGroups.deleteDynamicThingGroup({
    thingGroupName: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type DynamicThingGroups.DeleteDynamicThingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dynamicThingGroups
  .deleteDynamicThingGroup({ thingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingGroupName</code> | <code>string</code> | The name of the dynamic thing group to delete. |
| <code>expectedVersion?</code> | <code>number</code> | The expected version of the dynamic thing group to delete. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dynamicThingGroups.deleteDynamicThingGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[DynamicThingGroups.DeleteDynamicThingGroupError](src/resources/dynamic-thing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dynamicThingGroups.deleteDynamicThingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, DynamicThingGroups.DeleteDynamicThingGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDynamicThingGroup(request: DynamicThingGroups.UpdateDynamicThingGroupRequest, options?: RequestOptions): ApiPromise&lt;UpdateDynamicThingGroupResponse, DynamicThingGroups.UpdateDynamicThingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a dynamic thing group.

Requires permission to access the UpdateDynamicThingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dynamicThingGroups.updateDynamicThingGroup({
    thingGroupName: "some example string",
    body: { thingGroupProperties: {} },
  });
  // TODO: Handle 'response' of type UpdateDynamicThingGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type DynamicThingGroups.UpdateDynamicThingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dynamicThingGroups
  .updateDynamicThingGroup({ thingGroupName: "some example string", body: { thingGroupProperties: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDynamicThingGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingGroupName</code> | <code>string</code> | The name of the dynamic thing group to update. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[DynamicThingGroupsRequestUpdateDynamicThingGroup](src/models/dynamic-thing-groups-request-update-dynamic-thing-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dynamicThingGroups.updateDynamicThingGroup(request)`

- **OnSuccess**: <code>[UpdateDynamicThingGroupResponse](src/models/update-dynamic-thing-group-response.ts)</code>
- **OnError**: throws <code>[DynamicThingGroups.UpdateDynamicThingGroupError](src/resources/dynamic-thing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dynamicThingGroups.updateDynamicThingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDynamicThingGroupResponse, DynamicThingGroups.UpdateDynamicThingGroupError&gt;</code>, with `result.value` of type <code>[UpdateDynamicThingGroupResponse](src/models/update-dynamic-thing-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EffectivePolicies

> Source: [EffectivePolicies](src/resources/effective-policies.ts)

<details>
<summary><code>getEffectivePolicies(request: EffectivePolicies.GetEffectivePoliciesRequest, options?: RequestOptions): ApiPromise&lt;GetEffectivePoliciesResponse, EffectivePolicies.GetEffectivePoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of the policies that have an effect on the authorization behavior of the specified device when it connects to the IoT device gateway.

Requires permission to access the GetEffectivePolicies action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.effectivePolicies.getEffectivePolicies({ body: {} });
  // TODO: Handle 'response' of type GetEffectivePoliciesResponse
} catch (err) {
  // TODO: Handle 'err' of type EffectivePolicies.GetEffectivePoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.effectivePolicies.getEffectivePolicies({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEffectivePoliciesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName?</code> | <code>string</code> | The thing name. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[EffectivePoliciesRequest](src/models/effective-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.effectivePolicies.getEffectivePolicies(request)`

- **OnSuccess**: <code>[GetEffectivePoliciesResponse](src/models/get-effective-policies-response.ts)</code>
- **OnError**: throws <code>[EffectivePolicies.GetEffectivePoliciesError](src/resources/effective-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.effectivePolicies.getEffectivePolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEffectivePoliciesResponse, EffectivePolicies.GetEffectivePoliciesError&gt;</code>, with `result.value` of type <code>[GetEffectivePoliciesResponse](src/models/get-effective-policies-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Endpoint

> Source: [Endpoint](src/resources/endpoint.ts)

<details>
<summary><code>describeEndpoint(request?: Endpoint.DescribeEndpointRequest, options?: RequestOptions): ApiPromise&lt;DescribeEndpointResponse, Endpoint.DescribeEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a unique endpoint specific to the Amazon Web Services account making the call.

Requires permission to access the DescribeEndpoint action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.endpoint.describeEndpoint();
  // TODO: Handle 'response' of type DescribeEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type Endpoint.DescribeEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpoint.describeEndpoint().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>endpointType?</code> | <code>string</code> | <p>The endpoint type. Valid endpoint types include:</p> <ul> <li> <p> <code>iot:Data</code> - Returns a VeriSign signed data endpoint.</p> </li> </ul> <ul> <li> <p> <code>iot:Data-ATS</code> - Returns an ATS signed data endpoint.</p> </li> </ul> <ul> <li> <p> <code>iot:CredentialProvider</code> - Returns an IoT credentials provider API endpoint.</p> </li> </ul> <ul> <li> <p> <code>iot:Jobs</code> - Returns an IoT device management Jobs API endpoint.</p> </li> </ul> <p>We strongly recommend that customers use the newer <code>iot:Data-ATS</code> endpoint type to avoid issues related to the widespread distrust of Symantec certificate authorities.</p> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpoint.describeEndpoint(request)`

- **OnSuccess**: <code>[DescribeEndpointResponse](src/models/describe-endpoint-response.ts)</code>
- **OnError**: throws <code>[Endpoint.DescribeEndpointError](src/resources/endpoint.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpoint.describeEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeEndpointResponse, Endpoint.DescribeEndpointError&gt;</code>, with `result.value` of type <code>[DescribeEndpointResponse](src/models/describe-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EventConfigurationsApi

> Source: [EventConfigurationsApi](src/resources/event-configurations-api.ts)

<details>
<summary><code>describeEventConfigurations(request?: EventConfigurationsApi.DescribeEventConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;DescribeEventConfigurationsResponse, EventConfigurationsApi.DescribeEventConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes event configurations.

Requires permission to access the DescribeEventConfigurations action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.eventConfigurationsApi.describeEventConfigurations();
  // TODO: Handle 'response' of type DescribeEventConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type EventConfigurationsApi.DescribeEventConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventConfigurationsApi.describeEventConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeEventConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventConfigurationsApi.describeEventConfigurations(request)`

- **OnSuccess**: <code>[DescribeEventConfigurationsResponse](src/models/describe-event-configurations-response.ts)</code>
- **OnError**: throws <code>[EventConfigurationsApi.DescribeEventConfigurationsError](src/resources/event-configurations-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventConfigurationsApi.describeEventConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeEventConfigurationsResponse, EventConfigurationsApi.DescribeEventConfigurationsError&gt;</code>, with `result.value` of type <code>[DescribeEventConfigurationsResponse](src/models/describe-event-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEventConfigurations(request: EventConfigurationsApi.UpdateEventConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, EventConfigurationsApi.UpdateEventConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the event configurations.

Requires permission to access the UpdateEventConfigurations action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.eventConfigurationsApi.updateEventConfigurations({ body: {} });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type EventConfigurationsApi.UpdateEventConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventConfigurationsApi.updateEventConfigurations({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[EventConfigurationsRequest](src/models/event-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventConfigurationsApi.updateEventConfigurations(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[EventConfigurationsApi.UpdateEventConfigurationsError](src/resources/event-configurations-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventConfigurationsApi.updateEventConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, EventConfigurationsApi.UpdateEventConfigurationsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## FleetMetric

> Source: [FleetMetric](src/resources/fleet-metric.ts)

<details>
<summary><code>createFleetMetric(request: FleetMetric.CreateFleetMetricRequest, options?: RequestOptions): ApiPromise&lt;CreateFleetMetricResponse, FleetMetric.CreateFleetMetricError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a fleet metric.

Requires permission to access the CreateFleetMetric action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fleetMetric.createFleetMetric({
    metricName: "some example string",
    body: {
      queryString: "some example string",
      aggregationType: {},
      period: 1,
      aggregationField: "some example string",
    },
  });
  // TODO: Handle 'response' of type CreateFleetMetricResponse
} catch (err) {
  // TODO: Handle 'err' of type FleetMetric.CreateFleetMetricError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fleetMetric
  .createFleetMetric({
    metricName: "some example string",
    body: {
      queryString: "some example string",
      aggregationType: {},
      period: 1,
      aggregationField: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFleetMetricResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>metricName</code> | <code>string</code> | The name of the fleet metric to create. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[FleetMetricRequest](src/models/fleet-metric-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fleetMetric.createFleetMetric(request)`

- **OnSuccess**: <code>[CreateFleetMetricResponse](src/models/create-fleet-metric-response.ts)</code>
- **OnError**: throws <code>[FleetMetric.CreateFleetMetricError](src/resources/fleet-metric.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fleetMetric.createFleetMetric(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFleetMetricResponse, FleetMetric.CreateFleetMetricError&gt;</code>, with `result.value` of type <code>[CreateFleetMetricResponse](src/models/create-fleet-metric-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFleetMetric(request: FleetMetric.DeleteFleetMetricRequest, options?: RequestOptions): ApiPromise&lt;undefined, FleetMetric.DeleteFleetMetricError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified fleet metric. Returns successfully with no error if the deletion is successful or you specify a fleet metric that doesn't exist.

Requires permission to access the DeleteFleetMetric action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.fleetMetric.deleteFleetMetric({ metricName: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type FleetMetric.DeleteFleetMetricError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fleetMetric
  .deleteFleetMetric({ metricName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>metricName</code> | <code>string</code> | The name of the fleet metric to delete. |
| <code>expectedVersion?</code> | <code>number</code> | The expected version of the fleet metric to delete. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fleetMetric.deleteFleetMetric(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FleetMetric.DeleteFleetMetricError](src/resources/fleet-metric.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fleetMetric.deleteFleetMetric(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FleetMetric.DeleteFleetMetricError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetMetric(request: FleetMetric.DescribeFleetMetricRequest, options?: RequestOptions): ApiPromise&lt;DescribeFleetMetricResponse, FleetMetric.DescribeFleetMetricError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified fleet metric.

Requires permission to access the DescribeFleetMetric action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fleetMetric.describeFleetMetric({ metricName: "some example string" });
  // TODO: Handle 'response' of type DescribeFleetMetricResponse
} catch (err) {
  // TODO: Handle 'err' of type FleetMetric.DescribeFleetMetricError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fleetMetric
  .describeFleetMetric({ metricName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeFleetMetricResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>metricName</code> | <code>string</code> | The name of the fleet metric to describe. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fleetMetric.describeFleetMetric(request)`

- **OnSuccess**: <code>[DescribeFleetMetricResponse](src/models/describe-fleet-metric-response.ts)</code>
- **OnError**: throws <code>[FleetMetric.DescribeFleetMetricError](src/resources/fleet-metric.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fleetMetric.describeFleetMetric(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeFleetMetricResponse, FleetMetric.DescribeFleetMetricError&gt;</code>, with `result.value` of type <code>[DescribeFleetMetricResponse](src/models/describe-fleet-metric-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFleetMetric(request: FleetMetric.UpdateFleetMetricRequest, options?: RequestOptions): ApiPromise&lt;undefined, FleetMetric.UpdateFleetMetricError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the data for a fleet metric.

Requires permission to access the UpdateFleetMetric action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.fleetMetric.updateFleetMetric({
    metricName: "some example string",
    body: { indexName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type FleetMetric.UpdateFleetMetricError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fleetMetric
  .updateFleetMetric({ metricName: "some example string", body: { indexName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>metricName</code> | <code>string</code> | The name of the fleet metric to update. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[FleetMetricRequestUpdateFleetMetric](src/models/fleet-metric-request-update-fleet-metric.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fleetMetric.updateFleetMetric(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FleetMetric.UpdateFleetMetricError](src/resources/fleet-metric.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fleetMetric.updateFleetMetric(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FleetMetric.UpdateFleetMetricError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## FleetMetrics

> Source: [FleetMetrics](src/resources/fleet-metrics.ts)

<details>
<summary><code>listFleetMetrics(request?: FleetMetrics.ListFleetMetricsRequest, options?: RequestOptions): ApiPromise&lt;ListFleetMetricsResponse, FleetMetrics.ListFleetMetricsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all your fleet metrics.

Requires permission to access the ListFleetMetrics action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fleetMetrics.listFleetMetrics();
  // TODO: Handle 'response' of type ListFleetMetricsResponse
} catch (err) {
  // TODO: Handle 'err' of type FleetMetrics.ListFleetMetricsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fleetMetrics.listFleetMetrics().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFleetMetricsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <code>null</code> to receive the first set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in this operation. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fleetMetrics.listFleetMetrics(request)`

- **OnSuccess**: <code>[ListFleetMetricsResponse](src/models/list-fleet-metrics-response.ts)</code>
- **OnError**: throws <code>[FleetMetrics.ListFleetMetricsError](src/resources/fleet-metrics.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fleetMetrics.listFleetMetrics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFleetMetricsResponse, FleetMetrics.ListFleetMetricsError&gt;</code>, with `result.value` of type <code>[ListFleetMetricsResponse](src/models/list-fleet-metrics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Indexing

> Source: [Indexing](src/resources/indexing.ts)

<details>
<summary><code>getIndexingConfiguration(request?: Indexing.GetIndexingConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetIndexingConfigurationResponse, Indexing.GetIndexingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the indexing configuration.

Requires permission to access the GetIndexingConfiguration action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.indexing.getIndexingConfiguration();
  // TODO: Handle 'response' of type GetIndexingConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Indexing.GetIndexingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indexing.getIndexingConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIndexingConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indexing.getIndexingConfiguration(request)`

- **OnSuccess**: <code>[GetIndexingConfigurationResponse](src/models/get-indexing-configuration-response.ts)</code>
- **OnError**: throws <code>[Indexing.GetIndexingConfigurationError](src/resources/indexing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indexing.getIndexingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIndexingConfigurationResponse, Indexing.GetIndexingConfigurationError&gt;</code>, with `result.value` of type <code>[GetIndexingConfigurationResponse](src/models/get-indexing-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIndexingConfiguration(request: Indexing.UpdateIndexingConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Indexing.UpdateIndexingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the search configuration.

Requires permission to access the UpdateIndexingConfiguration action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.indexing.updateIndexingConfiguration({ body: {} });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Indexing.UpdateIndexingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indexing.updateIndexingConfiguration({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[IndexingConfigRequest](src/models/indexing-config-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indexing.updateIndexingConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Indexing.UpdateIndexingConfigurationError](src/resources/indexing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indexing.updateIndexingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Indexing.UpdateIndexingConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Indices

> Source: [Indices](src/resources/indices.ts)

<details>
<summary><code>describeIndex(request: Indices.DescribeIndexRequest, options?: RequestOptions): ApiPromise&lt;DescribeIndexResponse, Indices.DescribeIndexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a search index.

Requires permission to access the DescribeIndex action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.indices.describeIndex({ indexName: "some example string" });
  // TODO: Handle 'response' of type DescribeIndexResponse
} catch (err) {
  // TODO: Handle 'err' of type Indices.DescribeIndexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indices.describeIndex({ indexName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeIndexResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>indexName</code> | <code>string</code> | The index name. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indices.describeIndex(request)`

- **OnSuccess**: <code>[DescribeIndexResponse](src/models/describe-index-response.ts)</code>
- **OnError**: throws <code>[Indices.DescribeIndexError](src/resources/indices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indices.describeIndex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeIndexResponse, Indices.DescribeIndexError&gt;</code>, with `result.value` of type <code>[DescribeIndexResponse](src/models/describe-index-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBucketsAggregation(request: Indices.GetBucketsAggregationRequest, options?: RequestOptions): ApiPromise&lt;GetBucketsAggregationResponse, Indices.GetBucketsAggregationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Aggregates on indexed data with search queries pertaining to particular fields.

Requires permission to access the GetBucketsAggregation action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.indices.getBucketsAggregation({
    body: {
      queryString: "some example string",
      aggregationField: "some example string",
      bucketsAggregationType: {},
    },
  });
  // TODO: Handle 'response' of type GetBucketsAggregationResponse
} catch (err) {
  // TODO: Handle 'err' of type Indices.GetBucketsAggregationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indices
  .getBucketsAggregation({
    body: {
      queryString: "some example string",
      aggregationField: "some example string",
      bucketsAggregationType: {},
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBucketsAggregationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[IndicesBucketsRequest](src/models/indices-buckets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indices.getBucketsAggregation(request)`

- **OnSuccess**: <code>[GetBucketsAggregationResponse](src/models/get-buckets-aggregation-response.ts)</code>
- **OnError**: throws <code>[Indices.GetBucketsAggregationError](src/resources/indices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indices.getBucketsAggregation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBucketsAggregationResponse, Indices.GetBucketsAggregationError&gt;</code>, with `result.value` of type <code>[GetBucketsAggregationResponse](src/models/get-buckets-aggregation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCardinality(request: Indices.GetCardinalityRequest, options?: RequestOptions): ApiPromise&lt;GetCardinalityResponse, Indices.GetCardinalityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the approximate count of unique values that match the query.

Requires permission to access the GetCardinality action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.indices.getCardinality({ body: { queryString: "some example string" } });
  // TODO: Handle 'response' of type GetCardinalityResponse
} catch (err) {
  // TODO: Handle 'err' of type Indices.GetCardinalityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indices
  .getCardinality({ body: { queryString: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCardinalityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[IndicesCardinalityRequest](src/models/indices-cardinality-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indices.getCardinality(request)`

- **OnSuccess**: <code>[GetCardinalityResponse](src/models/get-cardinality-response.ts)</code>
- **OnError**: throws <code>[Indices.GetCardinalityError](src/resources/indices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indices.getCardinality(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCardinalityResponse, Indices.GetCardinalityError&gt;</code>, with `result.value` of type <code>[GetCardinalityResponse](src/models/get-cardinality-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPercentiles(request: Indices.GetPercentilesRequest, options?: RequestOptions): ApiPromise&lt;GetPercentilesResponse, Indices.GetPercentilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Groups the aggregated values that match the query into percentile groupings. The default percentile groupings are: 1,5,25,50,75,95,99, although you can specify your own when you call GetPercentiles. This function returns a value for each percentile group specified (or the default percentile groupings). The percentile group "1" contains the aggregated field value that occurs in approximately one percent of the values that match the query. The percentile group "5" contains the aggregated field value that occurs in approximately five percent of the values that match the query, and so on. The result is an approximation, the more values that match the query, the more accurate the percentile values.

Requires permission to access the GetPercentiles action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.indices.getPercentiles({ body: { queryString: "some example string" } });
  // TODO: Handle 'response' of type GetPercentilesResponse
} catch (err) {
  // TODO: Handle 'err' of type Indices.GetPercentilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indices
  .getPercentiles({ body: { queryString: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPercentilesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[IndicesPercentilesRequest](src/models/indices-percentiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indices.getPercentiles(request)`

- **OnSuccess**: <code>[GetPercentilesResponse](src/models/get-percentiles-response.ts)</code>
- **OnError**: throws <code>[Indices.GetPercentilesError](src/resources/indices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indices.getPercentiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPercentilesResponse, Indices.GetPercentilesError&gt;</code>, with `result.value` of type <code>[GetPercentilesResponse](src/models/get-percentiles-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStatistics(request: Indices.GetStatisticsRequest, options?: RequestOptions): ApiPromise&lt;GetStatisticsResponse, Indices.GetStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the count, average, sum, minimum, maximum, sum of squares, variance, and standard deviation for the specified aggregated field. If the aggregation field is of type String, only the count statistic is returned.

Requires permission to access the GetStatistics action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.indices.getStatistics({ body: { queryString: "some example string" } });
  // TODO: Handle 'response' of type GetStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Indices.GetStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indices
  .getStatistics({ body: { queryString: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[IndicesStatisticsRequest](src/models/indices-statistics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indices.getStatistics(request)`

- **OnSuccess**: <code>[GetStatisticsResponse](src/models/get-statistics-response.ts)</code>
- **OnError**: throws <code>[Indices.GetStatisticsError](src/resources/indices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indices.getStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStatisticsResponse, Indices.GetStatisticsError&gt;</code>, with `result.value` of type <code>[GetStatisticsResponse](src/models/get-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIndices(request?: Indices.ListIndicesRequest, options?: RequestOptions): ApiPromise&lt;ListIndicesResponse, Indices.ListIndicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the search indices.

Requires permission to access the ListIndices action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.indices.listIndices();
  // TODO: Handle 'response' of type ListIndicesResponse
} catch (err) {
  // TODO: Handle 'err' of type Indices.ListIndicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indices.listIndices().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIndicesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token used to get the next set of results, or <code>null</code> if there are no additional results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indices.listIndices(request)`

- **OnSuccess**: <code>[ListIndicesResponse](src/models/list-indices-response.ts)</code>
- **OnError**: throws <code>[Indices.ListIndicesError](src/resources/indices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indices.listIndices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIndicesResponse, Indices.ListIndicesError&gt;</code>, with `result.value` of type <code>[ListIndicesResponse](src/models/list-indices-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchIndex(request: Indices.SearchIndexRequest, options?: RequestOptions): ApiPromise&lt;SearchIndexResponse, Indices.SearchIndexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The query search index.

Requires permission to access the SearchIndex action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.indices.searchIndex({ body: { queryString: "some example string" } });
  // TODO: Handle 'response' of type SearchIndexResponse
} catch (err) {
  // TODO: Handle 'err' of type Indices.SearchIndexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indices
  .searchIndex({ body: { queryString: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchIndexResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[IndicesSearchRequest](src/models/indices-search-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indices.searchIndex(request)`

- **OnSuccess**: <code>[SearchIndexResponse](src/models/search-index-response.ts)</code>
- **OnError**: throws <code>[Indices.SearchIndexError](src/resources/indices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indices.searchIndex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchIndexResponse, Indices.SearchIndexError&gt;</code>, with `result.value` of type <code>[SearchIndexResponse](src/models/search-index-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## JobTemplates

> Source: [JobTemplates](src/resources/job-templates.ts)

<details>
<summary><code>createJobTemplate(request: JobTemplates.CreateJobTemplateRequest, options?: RequestOptions): ApiPromise&lt;CreateJobTemplateResponse, JobTemplates.CreateJobTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a job template.

Requires permission to access the CreateJobTemplate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobTemplates.createJobTemplate({
    jobTemplateId: "some example string",
    body: { description: "some example string" },
  });
  // TODO: Handle 'response' of type CreateJobTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type JobTemplates.CreateJobTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobTemplates
  .createJobTemplate({ jobTemplateId: "some example string", body: { description: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateJobTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobTemplateId</code> | <code>string</code> | A unique identifier for the job template. We recommend using a UUID. Alpha-numeric characters, "-", and "_" are valid for use here. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[JobTemplatesRequest](src/models/job-templates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobTemplates.createJobTemplate(request)`

- **OnSuccess**: <code>[CreateJobTemplateResponse](src/models/create-job-template-response.ts)</code>
- **OnError**: throws <code>[JobTemplates.CreateJobTemplateError](src/resources/job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobTemplates.createJobTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateJobTemplateResponse, JobTemplates.CreateJobTemplateError&gt;</code>, with `result.value` of type <code>[CreateJobTemplateResponse](src/models/create-job-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteJobTemplate(request: JobTemplates.DeleteJobTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, JobTemplates.DeleteJobTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified job template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.jobTemplates.deleteJobTemplate({ jobTemplateId: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type JobTemplates.DeleteJobTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobTemplates
  .deleteJobTemplate({ jobTemplateId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobTemplateId</code> | <code>string</code> | The unique identifier of the job template to delete. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobTemplates.deleteJobTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[JobTemplates.DeleteJobTemplateError](src/resources/job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobTemplates.deleteJobTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, JobTemplates.DeleteJobTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeJobTemplate(request: JobTemplates.DescribeJobTemplateRequest, options?: RequestOptions): ApiPromise&lt;DescribeJobTemplateResponse, JobTemplates.DescribeJobTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a job template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobTemplates.describeJobTemplate({ jobTemplateId: "some example string" });
  // TODO: Handle 'response' of type DescribeJobTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type JobTemplates.DescribeJobTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobTemplates
  .describeJobTemplate({ jobTemplateId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeJobTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobTemplateId</code> | <code>string</code> | The unique identifier of the job template. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobTemplates.describeJobTemplate(request)`

- **OnSuccess**: <code>[DescribeJobTemplateResponse](src/models/describe-job-template-response.ts)</code>
- **OnError**: throws <code>[JobTemplates.DescribeJobTemplateError](src/resources/job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobTemplates.describeJobTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeJobTemplateResponse, JobTemplates.DescribeJobTemplateError&gt;</code>, with `result.value` of type <code>[DescribeJobTemplateResponse](src/models/describe-job-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobTemplates(request?: JobTemplates.ListJobTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListJobTemplatesResponse, JobTemplates.ListJobTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of job templates.

Requires permission to access the ListJobTemplates action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobTemplates.listJobTemplates();
  // TODO: Handle 'response' of type ListJobTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type JobTemplates.ListJobTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobTemplates.listJobTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in the list. |
| <code>nextToken?</code> | <code>string</code> | The token to use to return the next set of results in the list. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobTemplates.listJobTemplates(request)`

- **OnSuccess**: <code>[ListJobTemplatesResponse](src/models/list-job-templates-response.ts)</code>
- **OnError**: throws <code>[JobTemplates.ListJobTemplatesError](src/resources/job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobTemplates.listJobTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobTemplatesResponse, JobTemplates.ListJobTemplatesError&gt;</code>, with `result.value` of type <code>[ListJobTemplatesResponse](src/models/list-job-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Jobs

> Source: [Jobs](src/resources/jobs.ts)

<details>
<summary><code>associateTargetsWithJob(request: Jobs.AssociateTargetsWithJobRequest, options?: RequestOptions): ApiPromise&lt;AssociateTargetsWithJobResponse, Jobs.AssociateTargetsWithJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a group with a continuous job. The following criteria must be met:

The job must have been created with the targetSelection field set to "CONTINUOUS".

The job status must currently be "IN_PROGRESS".

The total number of targets associated with a job must not exceed 100.

Requires permission to access the AssociateTargetsWithJob action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.associateTargetsWithJob({
    jobId: "some example string",
    body: { targets: ["some example string"] },
  });
  // TODO: Handle 'response' of type AssociateTargetsWithJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.AssociateTargetsWithJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .associateTargetsWithJob({ jobId: "some example string", body: { targets: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociateTargetsWithJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The unique identifier you assigned to this job when it was created. |
| <code>namespaceId?</code> | <code>string</code> | <p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[JobsTargetsRequest](src/models/jobs-targets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.associateTargetsWithJob(request)`

- **OnSuccess**: <code>[AssociateTargetsWithJobResponse](src/models/associate-targets-with-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.AssociateTargetsWithJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.associateTargetsWithJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociateTargetsWithJobResponse, Jobs.AssociateTargetsWithJobError&gt;</code>, with `result.value` of type <code>[AssociateTargetsWithJobResponse](src/models/associate-targets-with-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelJob(request: Jobs.CancelJobRequest, options?: RequestOptions): ApiPromise&lt;CancelJobResponse, Jobs.CancelJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a job.

Requires permission to access the CancelJob action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.cancelJob({ jobId: "some example string", body: {} });
  // TODO: Handle 'response' of type CancelJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.CancelJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.cancelJob({ jobId: "some example string", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The unique identifier you assigned to this job when it was created. |
| <code>force?</code> | <code>boolean</code> | <p>(Optional) If <code>true</code> job executions with status "IN_PROGRESS" and "QUEUED" are canceled, otherwise only job executions with status "QUEUED" are canceled. The default is <code>false</code>.</p> <p>Canceling a job which is "IN_PROGRESS", will cause a device which is executing the job to be unable to update the job execution status. Use caution and ensure that each device executing a job which is canceled is able to recover to a valid state.</p> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[JobsCancelRequest](src/models/jobs-cancel-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.cancelJob(request)`

- **OnSuccess**: <code>[CancelJobResponse](src/models/cancel-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.CancelJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.cancelJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelJobResponse, Jobs.CancelJobError&gt;</code>, with `result.value` of type <code>[CancelJobResponse](src/models/cancel-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createJob(request: Jobs.CreateJobRequest, options?: RequestOptions): ApiPromise&lt;CreateJobResponse, Jobs.CreateJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a job.

Requires permission to access the CreateJob action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.createJob({
    jobId: "some example string",
    body: { targets: ["some example string"] },
  });
  // TODO: Handle 'response' of type CreateJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.CreateJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .createJob({ jobId: "some example string", body: { targets: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | A job identifier which must be unique for your Amazon Web Services account. We recommend using a UUID. Alpha-numeric characters, "-" and "_" are valid for use here. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[JobsRequest](src/models/jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.createJob(request)`

- **OnSuccess**: <code>[CreateJobResponse](src/models/create-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.CreateJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.createJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateJobResponse, Jobs.CreateJobError&gt;</code>, with `result.value` of type <code>[CreateJobResponse](src/models/create-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteJob(request: Jobs.DeleteJobRequest, options?: RequestOptions): ApiPromise&lt;undefined, Jobs.DeleteJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a job and its related job executions.

Deleting a job may take time, depending on the number of job executions created for the job and various other factors. While the job is being deleted, the status of the job will be shown as "DELETION_IN_PROGRESS". Attempting to delete or cancel a job whose status is already "DELETION_IN_PROGRESS" will result in an error.

Only 10 jobs may have status "DELETION_IN_PROGRESS" at the same time, or a LimitExceededException will occur.

Requires permission to access the DeleteJob action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.jobs.deleteJob({ jobId: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Jobs.DeleteJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.deleteJob({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | <p>The ID of the job to be deleted.</p> <p>After a job deletion is completed, you may reuse this jobId when you create a new job. However, this is not recommended, and you must ensure that your devices are not using the jobId to refer to the deleted job.</p> |
| <code>force?</code> | <code>boolean</code> | <p>(Optional) When true, you can delete a job which is "IN_PROGRESS". Otherwise, you can only delete a job which is in a terminal state ("COMPLETED" or "CANCELED") or an exception will occur. The default is false.</p> <note> <p>Deleting a job which is "IN_PROGRESS", will cause a device which is executing the job to be unable to access job information or update the job execution status. Use caution and ensure that each device executing a job which is deleted is able to recover to a valid state.</p> </note> |
| <code>namespaceId?</code> | <code>string</code> | <p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.deleteJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Jobs.DeleteJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.deleteJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Jobs.DeleteJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeJob(request: Jobs.DescribeJobRequest, options?: RequestOptions): ApiPromise&lt;DescribeJobResponse, Jobs.DescribeJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a job.

Requires permission to access the DescribeJob action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.describeJob({ jobId: "some example string" });
  // TODO: Handle 'response' of type DescribeJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.DescribeJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.describeJob({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The unique identifier you assigned to this job when it was created. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.describeJob(request)`

- **OnSuccess**: <code>[DescribeJobResponse](src/models/describe-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.DescribeJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.describeJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeJobResponse, Jobs.DescribeJobError&gt;</code>, with `result.value` of type <code>[DescribeJobResponse](src/models/describe-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getJobDocument(request: Jobs.GetJobDocumentRequest, options?: RequestOptions): ApiPromise&lt;GetJobDocumentResponse, Jobs.GetJobDocumentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a job document.

Requires permission to access the GetJobDocument action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.getJobDocument({ jobId: "some example string" });
  // TODO: Handle 'response' of type GetJobDocumentResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.GetJobDocumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.getJobDocument({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetJobDocumentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The unique identifier you assigned to this job when it was created. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.getJobDocument(request)`

- **OnSuccess**: <code>[GetJobDocumentResponse](src/models/get-job-document-response.ts)</code>
- **OnError**: throws <code>[Jobs.GetJobDocumentError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.getJobDocument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetJobDocumentResponse, Jobs.GetJobDocumentError&gt;</code>, with `result.value` of type <code>[GetJobDocumentResponse](src/models/get-job-document-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobExecutionsForJob(request: Jobs.ListJobExecutionsForJobRequest, options?: RequestOptions): ApiPromise&lt;ListJobExecutionsForJobResponse, Jobs.ListJobExecutionsForJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the job executions for a job.

Requires permission to access the ListJobExecutionsForJob action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.listJobExecutionsForJob({ jobId: "some example string" });
  // TODO: Handle 'response' of type ListJobExecutionsForJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ListJobExecutionsForJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.listJobExecutionsForJob({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobExecutionsForJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The unique identifier you assigned to this job when it was created. |
| <code>status?</code> | <code>[JobExecutionStatus](src/models/job-execution-status.ts)</code> | The status of the job. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token to retrieve the next set of results. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.listJobExecutionsForJob(request)`

- **OnSuccess**: <code>[ListJobExecutionsForJobResponse](src/models/list-job-executions-for-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.ListJobExecutionsForJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.listJobExecutionsForJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobExecutionsForJobResponse, Jobs.ListJobExecutionsForJobError&gt;</code>, with `result.value` of type <code>[ListJobExecutionsForJobResponse](src/models/list-job-executions-for-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobs(request?: Jobs.ListJobsRequest, options?: RequestOptions): ApiPromise&lt;ListJobsResponse, Jobs.ListJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists jobs.

Requires permission to access the ListJobs action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.listJobs();
  // TODO: Handle 'response' of type ListJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ListJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.listJobs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>status?</code> | <code>[JobStatus](src/models/job-status.ts)</code> | An optional filter that lets you search for jobs that have the specified status. |
| <code>targetSelection?</code> | <code>[TargetSelection](src/models/target-selection.ts)</code> | <p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group. </p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note> |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return per request. |
| <code>nextToken?</code> | <code>string</code> | The token to retrieve the next set of results. |
| <code>thingGroupName?</code> | <code>string</code> | A filter that limits the returned jobs to those for the specified group. |
| <code>thingGroupId?</code> | <code>string</code> | A filter that limits the returned jobs to those for the specified group. |
| <code>namespaceId?</code> | <code>string</code> | <p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.listJobs(request)`

- **OnSuccess**: <code>[ListJobsResponse](src/models/list-jobs-response.ts)</code>
- **OnError**: throws <code>[Jobs.ListJobsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.listJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobsResponse, Jobs.ListJobsError&gt;</code>, with `result.value` of type <code>[ListJobsResponse](src/models/list-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateJob(request: Jobs.UpdateJobRequest, options?: RequestOptions): ApiPromise&lt;undefined, Jobs.UpdateJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates supported fields of the specified job.

Requires permission to access the UpdateJob action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.jobs.updateJob({ jobId: "some example string", body: {} });
} catch (err) {
  // TODO: Handle 'err' of type Jobs.UpdateJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.updateJob({ jobId: "some example string", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The ID of the job to be updated. |
| <code>namespaceId?</code> | <code>string</code> | <p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[JobsRequestUpdateJob](src/models/jobs-request-update-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.updateJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Jobs.UpdateJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.updateJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Jobs.UpdateJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## KeysAndCertificate

> Source: [KeysAndCertificate](src/resources/keys-and-certificate.ts)

<details>
<summary><code>createKeysAndCertificate(request?: KeysAndCertificate.CreateKeysAndCertificateRequest, options?: RequestOptions): ApiPromise&lt;CreateKeysAndCertificateResponse, KeysAndCertificate.CreateKeysAndCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a 2048-bit RSA key pair and issues an X.509 certificate using the issued public key. You can also call CreateKeysAndCertificate over MQTT from a device, for more information, see Provisioning MQTT API.

Note This is the only time IoT issues the private key for this certificate, so it is important to keep it in a secure location.

Requires permission to access the CreateKeysAndCertificate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.keysAndCertificate.createKeysAndCertificate();
  // TODO: Handle 'response' of type CreateKeysAndCertificateResponse
} catch (err) {
  // TODO: Handle 'err' of type KeysAndCertificate.CreateKeysAndCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.keysAndCertificate.createKeysAndCertificate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateKeysAndCertificateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>setAsActive?</code> | <code>boolean</code> | Specifies whether the certificate is active. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.keysAndCertificate.createKeysAndCertificate(request)`

- **OnSuccess**: <code>[CreateKeysAndCertificateResponse](src/models/create-keys-and-certificate-response.ts)</code>
- **OnError**: throws <code>[KeysAndCertificate.CreateKeysAndCertificateError](src/resources/keys-and-certificate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.keysAndCertificate.createKeysAndCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateKeysAndCertificateResponse, KeysAndCertificate.CreateKeysAndCertificateError&gt;</code>, with `result.value` of type <code>[CreateKeysAndCertificateResponse](src/models/create-keys-and-certificate-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LoggingOptionsApi

> Source: [LoggingOptionsApi](src/resources/logging-options-api.ts)

<details>
<summary><code>getLoggingOptions(request?: LoggingOptionsApi.GetLoggingOptionsRequest, options?: RequestOptions): ApiPromise&lt;GetLoggingOptionsResponse, LoggingOptionsApi.GetLoggingOptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the logging options.

NOTE: use of this command is not recommended. Use GetV2LoggingOptions instead.

Requires permission to access the GetLoggingOptions action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.loggingOptionsApi.getLoggingOptions();
  // TODO: Handle 'response' of type GetLoggingOptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type LoggingOptionsApi.GetLoggingOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loggingOptionsApi.getLoggingOptions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLoggingOptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loggingOptionsApi.getLoggingOptions(request)`

- **OnSuccess**: <code>[GetLoggingOptionsResponse](src/models/get-logging-options-response.ts)</code>
- **OnError**: throws <code>[LoggingOptionsApi.GetLoggingOptionsError](src/resources/logging-options-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loggingOptionsApi.getLoggingOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLoggingOptionsResponse, LoggingOptionsApi.GetLoggingOptionsError&gt;</code>, with `result.value` of type <code>[GetLoggingOptionsResponse](src/models/get-logging-options-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setLoggingOptions(request: LoggingOptionsApi.SetLoggingOptionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoggingOptionsApi.SetLoggingOptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the logging options.

NOTE: use of this command is not recommended. Use SetV2LoggingOptions instead.

Requires permission to access the SetLoggingOptions action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loggingOptionsApi.setLoggingOptions({ body: { loggingOptionsPayload: {} } });
} catch (err) {
  // TODO: Handle 'err' of type LoggingOptionsApi.SetLoggingOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loggingOptionsApi
  .setLoggingOptions({ body: { loggingOptionsPayload: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[LoggingOptionsRequest](src/models/logging-options-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loggingOptionsApi.setLoggingOptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoggingOptionsApi.SetLoggingOptionsError](src/resources/logging-options-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loggingOptionsApi.setLoggingOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoggingOptionsApi.SetLoggingOptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ManagedJobTemplates

> Source: [ManagedJobTemplates](src/resources/managed-job-templates.ts)

<details>
<summary><code>describeManagedJobTemplate(request: ManagedJobTemplates.DescribeManagedJobTemplateRequest, options?: RequestOptions): ApiPromise&lt;DescribeManagedJobTemplateResponse, ManagedJobTemplates.DescribeManagedJobTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

View details of a managed job template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.managedJobTemplates.describeManagedJobTemplate({
    templateName: "some example string",
  });
  // TODO: Handle 'response' of type DescribeManagedJobTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type ManagedJobTemplates.DescribeManagedJobTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.managedJobTemplates
  .describeManagedJobTemplate({ templateName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeManagedJobTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>templateName</code> | <code>string</code> | The unique name of a managed job template, which is required. |
| <code>templateVersion?</code> | <code>string</code> | An optional parameter to specify version of a managed template. If not specified, the pre-defined default version is returned. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.managedJobTemplates.describeManagedJobTemplate(request)`

- **OnSuccess**: <code>[DescribeManagedJobTemplateResponse](src/models/describe-managed-job-template-response.ts)</code>
- **OnError**: throws <code>[ManagedJobTemplates.DescribeManagedJobTemplateError](src/resources/managed-job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.managedJobTemplates.describeManagedJobTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeManagedJobTemplateResponse, ManagedJobTemplates.DescribeManagedJobTemplateError&gt;</code>, with `result.value` of type <code>[DescribeManagedJobTemplateResponse](src/models/describe-managed-job-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listManagedJobTemplates(request?: ManagedJobTemplates.ListManagedJobTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListManagedJobTemplatesResponse, ManagedJobTemplates.ListManagedJobTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of managed job templates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.managedJobTemplates.listManagedJobTemplates();
  // TODO: Handle 'response' of type ListManagedJobTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type ManagedJobTemplates.ListManagedJobTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.managedJobTemplates.listManagedJobTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListManagedJobTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>templateName?</code> | <code>string</code> | An optional parameter for template name. If specified, only the versions of the managed job templates that have the specified template name will be returned. |
| <code>maxResults?</code> | <code>number</code> | Maximum number of entries that can be returned. |
| <code>nextToken?</code> | <code>string</code> | The token to retrieve the next set of results. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.managedJobTemplates.listManagedJobTemplates(request)`

- **OnSuccess**: <code>[ListManagedJobTemplatesResponse](src/models/list-managed-job-templates-response.ts)</code>
- **OnError**: throws <code>[ManagedJobTemplates.ListManagedJobTemplatesError](src/resources/managed-job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.managedJobTemplates.listManagedJobTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListManagedJobTemplatesResponse, ManagedJobTemplates.ListManagedJobTemplatesError&gt;</code>, with `result.value` of type <code>[ListManagedJobTemplatesResponse](src/models/list-managed-job-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MetricValues

> Source: [MetricValues](src/resources/metric-values.ts)

<details>
<summary><code>listMetricValues(request: MetricValues.ListMetricValuesRequest, options?: RequestOptions): ApiPromise&lt;ListMetricValuesResponse, MetricValues.ListMetricValuesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the values reported for an IoT Device Defender metric (device-side metric, cloud-side metric, or custom metric) by the given thing during the specified time period.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metricValues.listMetricValues({
    thingName: "some example string",
    metricName: "some example string",
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  });
  // TODO: Handle 'response' of type ListMetricValuesResponse
} catch (err) {
  // TODO: Handle 'err' of type MetricValues.ListMetricValuesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricValues
  .listMetricValues({
    thingName: "some example string",
    metricName: "some example string",
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMetricValuesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The name of the thing for which security profile metric values are returned. |
| <code>metricName</code> | <code>string</code> | The name of the security profile metric for which values are returned. |
| <code>startTime</code> | <code>Date</code> (date-time) | The start of the time period for which metric values are returned. |
| <code>endTime</code> | <code>Date</code> (date-time) | The end of the time period for which metric values are returned. |
| <code>dimensionName?</code> | <code>string</code> | The dimension name. |
| <code>dimensionValueOperator?</code> | <code>[DimensionValueOperator](src/models/dimension-value-operator.ts)</code> | The dimension value operator. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricValues.listMetricValues(request)`

- **OnSuccess**: <code>[ListMetricValuesResponse](src/models/list-metric-values-response.ts)</code>
- **OnError**: throws <code>[MetricValues.ListMetricValuesError](src/resources/metric-values.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricValues.listMetricValues(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMetricValuesResponse, MetricValues.ListMetricValuesError&gt;</code>, with `result.value` of type <code>[ListMetricValuesResponse](src/models/list-metric-values-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Mitigationactions

> Source: [Mitigationactions](src/resources/mitigationactions.ts)

<details>
<summary><code>createMitigationAction(request: Mitigationactions.CreateMitigationActionRequest, options?: RequestOptions): ApiPromise&lt;CreateMitigationActionResponse, Mitigationactions.CreateMitigationActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Defines an action that can be applied to audit findings by using StartAuditMitigationActionsTask. Only certain types of mitigation actions can be applied to specific check names. For more information, see Mitigation actions. Each mitigation action can apply only one type of change.

Requires permission to access the CreateMitigationAction action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mitigationactions.createMitigationAction({
    actionName: "some example string",
    body: { roleArn: "some example string", actionParams: {} },
  });
  // TODO: Handle 'response' of type CreateMitigationActionResponse
} catch (err) {
  // TODO: Handle 'err' of type Mitigationactions.CreateMitigationActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mitigationactions
  .createMitigationAction({
    actionName: "some example string",
    body: { roleArn: "some example string", actionParams: {} },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMitigationActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>actionName</code> | <code>string</code> | A friendly name for the action. Choose a friendly name that accurately describes the action (for example, <code>EnableLoggingAction</code>). |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[MitigationactionsActionsRequest](src/models/mitigationactions-actions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mitigationactions.createMitigationAction(request)`

- **OnSuccess**: <code>[CreateMitigationActionResponse](src/models/create-mitigation-action-response.ts)</code>
- **OnError**: throws <code>[Mitigationactions.CreateMitigationActionError](src/resources/mitigationactions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mitigationactions.createMitigationAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMitigationActionResponse, Mitigationactions.CreateMitigationActionError&gt;</code>, with `result.value` of type <code>[CreateMitigationActionResponse](src/models/create-mitigation-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMitigationAction(request: Mitigationactions.DeleteMitigationActionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Mitigationactions.DeleteMitigationActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a defined mitigation action from your Amazon Web Services accounts.

Requires permission to access the DeleteMitigationAction action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mitigationactions.deleteMitigationAction({
    actionName: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Mitigationactions.DeleteMitigationActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mitigationactions
  .deleteMitigationAction({ actionName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>actionName</code> | <code>string</code> | The name of the mitigation action that you want to delete. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mitigationactions.deleteMitigationAction(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Mitigationactions.DeleteMitigationActionError](src/resources/mitigationactions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mitigationactions.deleteMitigationAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Mitigationactions.DeleteMitigationActionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMitigationAction(request: Mitigationactions.DescribeMitigationActionRequest, options?: RequestOptions): ApiPromise&lt;DescribeMitigationActionResponse, Mitigationactions.DescribeMitigationActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a mitigation action.

Requires permission to access the DescribeMitigationAction action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mitigationactions.describeMitigationAction({
    actionName: "some example string",
  });
  // TODO: Handle 'response' of type DescribeMitigationActionResponse
} catch (err) {
  // TODO: Handle 'err' of type Mitigationactions.DescribeMitigationActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mitigationactions
  .describeMitigationAction({ actionName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeMitigationActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>actionName</code> | <code>string</code> | The friendly name that uniquely identifies the mitigation action. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mitigationactions.describeMitigationAction(request)`

- **OnSuccess**: <code>[DescribeMitigationActionResponse](src/models/describe-mitigation-action-response.ts)</code>
- **OnError**: throws <code>[Mitigationactions.DescribeMitigationActionError](src/resources/mitigationactions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mitigationactions.describeMitigationAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeMitigationActionResponse, Mitigationactions.DescribeMitigationActionError&gt;</code>, with `result.value` of type <code>[DescribeMitigationActionResponse](src/models/describe-mitigation-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMitigationActions(request?: Mitigationactions.ListMitigationActionsRequest, options?: RequestOptions): ApiPromise&lt;ListMitigationActionsResponse, Mitigationactions.ListMitigationActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of all mitigation actions that match the specified filter criteria.

Requires permission to access the ListMitigationActions action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mitigationactions.listMitigationActions();
  // TODO: Handle 'response' of type ListMitigationActionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Mitigationactions.ListMitigationActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mitigationactions.listMitigationActions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMitigationActionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>actionType?</code> | <code>[MitigationActionType](src/models/mitigation-action-type.ts)</code> | Specify a value to limit the result to mitigation actions with a specific action type. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. The default is 25. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mitigationactions.listMitigationActions(request)`

- **OnSuccess**: <code>[ListMitigationActionsResponse](src/models/list-mitigation-actions-response.ts)</code>
- **OnError**: throws <code>[Mitigationactions.ListMitigationActionsError](src/resources/mitigationactions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mitigationactions.listMitigationActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMitigationActionsResponse, Mitigationactions.ListMitigationActionsError&gt;</code>, with `result.value` of type <code>[ListMitigationActionsResponse](src/models/list-mitigation-actions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMitigationAction(request: Mitigationactions.UpdateMitigationActionRequest, options?: RequestOptions): ApiPromise&lt;UpdateMitigationActionResponse, Mitigationactions.UpdateMitigationActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the definition for the specified mitigation action.

Requires permission to access the UpdateMitigationAction action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mitigationactions.updateMitigationAction({
    actionName: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type UpdateMitigationActionResponse
} catch (err) {
  // TODO: Handle 'err' of type Mitigationactions.UpdateMitigationActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mitigationactions
  .updateMitigationAction({ actionName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateMitigationActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>actionName</code> | <code>string</code> | The friendly name for the mitigation action. You cannot change the name by using <code>UpdateMitigationAction</code>. Instead, you must delete and recreate the mitigation action with the new name. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[MitigationactionsActionsRequestUpdateMitigationAction](src/models/mitigationactions-actions-request-update-mitigation-action.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mitigationactions.updateMitigationAction(request)`

- **OnSuccess**: <code>[UpdateMitigationActionResponse](src/models/update-mitigation-action-response.ts)</code>
- **OnError**: throws <code>[Mitigationactions.UpdateMitigationActionError](src/resources/mitigationactions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mitigationactions.updateMitigationAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateMitigationActionResponse, Mitigationactions.UpdateMitigationActionError&gt;</code>, with `result.value` of type <code>[UpdateMitigationActionResponse](src/models/update-mitigation-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## OtaUpdates

> Source: [OtaUpdates](src/resources/ota-updates.ts)

<details>
<summary><code>createOtaUpdate(request: OtaUpdates.CreateOtaUpdateRequest, options?: RequestOptions): ApiPromise&lt;CreateOtaUpdateResponse, OtaUpdates.CreateOtaUpdateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an IoT OTA update on a target group of things or groups.

Requires permission to access the CreateOTAUpdate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.otaUpdates.createOtaUpdate({
    otaUpdateId: "some example string",
    body: { targets: ["some example string"], files: [{}], roleArn: "some example string" },
  });
  // TODO: Handle 'response' of type CreateOtaUpdateResponse
} catch (err) {
  // TODO: Handle 'err' of type OtaUpdates.CreateOtaUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.otaUpdates
  .createOtaUpdate({
    otaUpdateId: "some example string",
    body: { targets: ["some example string"], files: [{}], roleArn: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateOtaUpdateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>otaUpdateId</code> | <code>string</code> | The ID of the OTA update to be created. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[OtaUpdatesRequest](src/models/ota-updates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.otaUpdates.createOtaUpdate(request)`

- **OnSuccess**: <code>[CreateOtaUpdateResponse](src/models/create-ota-update-response.ts)</code>
- **OnError**: throws <code>[OtaUpdates.CreateOtaUpdateError](src/resources/ota-updates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.otaUpdates.createOtaUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateOtaUpdateResponse, OtaUpdates.CreateOtaUpdateError&gt;</code>, with `result.value` of type <code>[CreateOtaUpdateResponse](src/models/create-ota-update-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteOtaUpdate(request: OtaUpdates.DeleteOtaUpdateRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, OtaUpdates.DeleteOtaUpdateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an OTA update.

Requires permission to access the DeleteOTAUpdate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.otaUpdates.deleteOtaUpdate({ otaUpdateId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type OtaUpdates.DeleteOtaUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.otaUpdates.deleteOtaUpdate({ otaUpdateId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>otaUpdateId</code> | <code>string</code> | The ID of the OTA update to delete. |
| <code>deleteStream?</code> | <code>boolean</code> | When true, the stream created by the OTAUpdate process is deleted when the OTA update is deleted. Ignored if the stream specified in the OTAUpdate is supplied by the user. |
| <code>forceDeleteAwsJob?</code> | <code>boolean</code> | When true, deletes the IoT job created by the OTAUpdate process even if it is "IN_PROGRESS". Otherwise, if the job is not in a terminal state ("COMPLETED" or "CANCELED") an exception will occur. The default is false. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.otaUpdates.deleteOtaUpdate(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[OtaUpdates.DeleteOtaUpdateError](src/resources/ota-updates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.otaUpdates.deleteOtaUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, OtaUpdates.DeleteOtaUpdateError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOtaUpdate(request: OtaUpdates.GetOtaUpdateRequest, options?: RequestOptions): ApiPromise&lt;GetOtaUpdateResponse, OtaUpdates.GetOtaUpdateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an OTA update.

Requires permission to access the GetOTAUpdate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.otaUpdates.getOtaUpdate({ otaUpdateId: "some example string" });
  // TODO: Handle 'response' of type GetOtaUpdateResponse
} catch (err) {
  // TODO: Handle 'err' of type OtaUpdates.GetOtaUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.otaUpdates.getOtaUpdate({ otaUpdateId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOtaUpdateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>otaUpdateId</code> | <code>string</code> | The OTA update ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.otaUpdates.getOtaUpdate(request)`

- **OnSuccess**: <code>[GetOtaUpdateResponse](src/models/get-ota-update-response.ts)</code>
- **OnError**: throws <code>[OtaUpdates.GetOtaUpdateError](src/resources/ota-updates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.otaUpdates.getOtaUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOtaUpdateResponse, OtaUpdates.GetOtaUpdateError&gt;</code>, with `result.value` of type <code>[GetOtaUpdateResponse](src/models/get-ota-update-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOtaUpdates(request?: OtaUpdates.ListOtaUpdatesRequest, options?: RequestOptions): ApiPromise&lt;ListOtaUpdatesResponse, OtaUpdates.ListOtaUpdatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists OTA updates.

Requires permission to access the ListOTAUpdates action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.otaUpdates.listOtaUpdates();
  // TODO: Handle 'response' of type ListOtaUpdatesResponse
} catch (err) {
  // TODO: Handle 'err' of type OtaUpdates.ListOtaUpdatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.otaUpdates.listOtaUpdates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOtaUpdatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>nextToken?</code> | <code>string</code> | A token used to retrieve the next set of results. |
| <code>otaUpdateStatus?</code> | <code>[OtaUpdateStatus](src/models/ota-update-status.ts)</code> | The OTA update job status. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.otaUpdates.listOtaUpdates(request)`

- **OnSuccess**: <code>[ListOtaUpdatesResponse](src/models/list-ota-updates-response.ts)</code>
- **OnError**: throws <code>[OtaUpdates.ListOtaUpdatesError](src/resources/ota-updates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.otaUpdates.listOtaUpdates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOtaUpdatesResponse, OtaUpdates.ListOtaUpdatesError&gt;</code>, with `result.value` of type <code>[ListOtaUpdatesResponse](src/models/list-ota-updates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Policies

> Source: [Policies](src/resources/policies.ts)

<details>
<summary><code>createPolicy(request: Policies.CreatePolicyRequest, options?: RequestOptions): ApiPromise&lt;CreatePolicyResponse, Policies.CreatePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an IoT policy.

The created policy is the default version for the policy. This operation creates a policy version with a version identifier of 1 and sets 1 as the policy's default version.

Requires permission to access the CreatePolicy action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policies.createPolicy({
    policyName: "some example string",
    body: { policyDocument: "some example string" },
  });
  // TODO: Handle 'response' of type CreatePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Policies.CreatePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .createPolicy({ policyName: "some example string", body: { policyDocument: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyName</code> | <code>string</code> | The policy name. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[PoliciesRequest](src/models/policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.createPolicy(request)`

- **OnSuccess**: <code>[CreatePolicyResponse](src/models/create-policy-response.ts)</code>
- **OnError**: throws <code>[Policies.CreatePolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.createPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePolicyResponse, Policies.CreatePolicyError&gt;</code>, with `result.value` of type <code>[CreatePolicyResponse](src/models/create-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPolicyVersion(request: Policies.CreatePolicyVersionRequest, options?: RequestOptions): ApiPromise&lt;CreatePolicyVersionResponse, Policies.CreatePolicyVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new version of the specified IoT policy. To update a policy, create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must use DeletePolicyVersion to delete an existing version before you create a new one.

Optionally, you can set the new version as the policy's default version. The default version is the operative version (that is, the version that is in effect for the certificates to which the policy is attached).

Requires permission to access the CreatePolicyVersion action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policies.createPolicyVersion({
    policyName: "some example string",
    body: { policyDocument: "some example string" },
  });
  // TODO: Handle 'response' of type CreatePolicyVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Policies.CreatePolicyVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .createPolicyVersion({ policyName: "some example string", body: { policyDocument: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePolicyVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyName</code> | <code>string</code> | The policy name. |
| <code>setAsDefault?</code> | <code>boolean</code> | Specifies whether the policy version is set as the default. When this parameter is true, the new policy version becomes the operative version (that is, the version that is in effect for the certificates to which the policy is attached). |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[PoliciesVersionRequest](src/models/policies-version-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.createPolicyVersion(request)`

- **OnSuccess**: <code>[CreatePolicyVersionResponse](src/models/create-policy-version-response.ts)</code>
- **OnError**: throws <code>[Policies.CreatePolicyVersionError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.createPolicyVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePolicyVersionResponse, Policies.CreatePolicyVersionError&gt;</code>, with `result.value` of type <code>[CreatePolicyVersionResponse](src/models/create-policy-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePolicy(request: Policies.DeletePolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, Policies.DeletePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified policy.

A policy cannot be deleted if it has non-default versions or it is attached to any certificate.

To delete a policy, use the DeletePolicyVersion action to delete all non-default versions of the policy; use the DetachPolicy action to detach the policy from any certificate; and then use the DeletePolicy action to delete the policy.

When a policy is deleted using DeletePolicy, its default version is deleted with it.

Because of the distributed nature of Amazon Web Services, it can take up to five minutes after a policy is detached before it's ready to be deleted.

Requires permission to access the DeletePolicy action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.deletePolicy({ policyName: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Policies.DeletePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies.deletePolicy({ policyName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyName</code> | <code>string</code> | The name of the policy to delete. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.deletePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.DeletePolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.deletePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.DeletePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePolicyVersion(request: Policies.DeletePolicyVersionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Policies.DeletePolicyVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified version of the specified policy. You cannot delete the default version of a policy using this action. To delete the default version of a policy, use DeletePolicy. To find out which version of a policy is marked as the default version, use ListPolicyVersions.

Requires permission to access the DeletePolicyVersion action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.deletePolicyVersion({
    policyName: "some example string",
    policyVersionId: "some example string",
  });
} catch (err) {
  // TODO: Handle 'err' of type Policies.DeletePolicyVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .deletePolicyVersion({ policyName: "some example string", policyVersionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyName</code> | <code>string</code> | The name of the policy. |
| <code>policyVersionId</code> | <code>string</code> | The policy version ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.deletePolicyVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.DeletePolicyVersionError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.deletePolicyVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.DeletePolicyVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolicy(request: Policies.GetPolicyRequest, options?: RequestOptions): ApiPromise&lt;GetPolicyResponse, Policies.GetPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified policy with the policy document of the default version.

Requires permission to access the GetPolicy action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policies.getPolicy({ policyName: "some example string" });
  // TODO: Handle 'response' of type GetPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Policies.GetPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies.getPolicy({ policyName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyName</code> | <code>string</code> | The name of the policy. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.getPolicy(request)`

- **OnSuccess**: <code>[GetPolicyResponse](src/models/get-policy-response.ts)</code>
- **OnError**: throws <code>[Policies.GetPolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.getPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPolicyResponse, Policies.GetPolicyError&gt;</code>, with `result.value` of type <code>[GetPolicyResponse](src/models/get-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolicyVersion(request: Policies.GetPolicyVersionRequest, options?: RequestOptions): ApiPromise&lt;GetPolicyVersionResponse, Policies.GetPolicyVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified policy version.

Requires permission to access the GetPolicyVersion action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policies.getPolicyVersion({
    policyName: "some example string",
    policyVersionId: "some example string",
  });
  // TODO: Handle 'response' of type GetPolicyVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Policies.GetPolicyVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .getPolicyVersion({ policyName: "some example string", policyVersionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPolicyVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyName</code> | <code>string</code> | The name of the policy. |
| <code>policyVersionId</code> | <code>string</code> | The policy version ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.getPolicyVersion(request)`

- **OnSuccess**: <code>[GetPolicyVersionResponse](src/models/get-policy-version-response.ts)</code>
- **OnError**: throws <code>[Policies.GetPolicyVersionError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.getPolicyVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPolicyVersionResponse, Policies.GetPolicyVersionError&gt;</code>, with `result.value` of type <code>[GetPolicyVersionResponse](src/models/get-policy-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPolicies(request?: Policies.ListPoliciesRequest, options?: RequestOptions): ApiPromise&lt;ListPoliciesResponse, Policies.ListPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your policies.

Requires permission to access the ListPolicies action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policies.listPolicies();
  // TODO: Handle 'response' of type ListPoliciesResponse
} catch (err) {
  // TODO: Handle 'err' of type Policies.ListPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies.listPolicies().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPoliciesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>marker?</code> | <code>string</code> | The marker for the next set of results. |
| <code>pageSize?</code> | <code>number</code> | The result page size. |
| <code>isAscendingOrder?</code> | <code>boolean</code> | Specifies the order for results. If true, the results are returned in ascending creation order. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.listPolicies(request)`

- **OnSuccess**: <code>[ListPoliciesResponse](src/models/list-policies-response.ts)</code>
- **OnError**: throws <code>[Policies.ListPoliciesError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.listPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPoliciesResponse, Policies.ListPoliciesError&gt;</code>, with `result.value` of type <code>[ListPoliciesResponse](src/models/list-policies-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPolicyVersions(request: Policies.ListPolicyVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListPolicyVersionsResponse, Policies.ListPolicyVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the versions of the specified policy and identifies the default version.

Requires permission to access the ListPolicyVersions action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policies.listPolicyVersions({ policyName: "some example string" });
  // TODO: Handle 'response' of type ListPolicyVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Policies.ListPolicyVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies.listPolicyVersions({ policyName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPolicyVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyName</code> | <code>string</code> | The policy name. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.listPolicyVersions(request)`

- **OnSuccess**: <code>[ListPolicyVersionsResponse](src/models/list-policy-versions-response.ts)</code>
- **OnError**: throws <code>[Policies.ListPolicyVersionsError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.listPolicyVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPolicyVersionsResponse, Policies.ListPolicyVersionsError&gt;</code>, with `result.value` of type <code>[ListPolicyVersionsResponse](src/models/list-policy-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setDefaultPolicyVersion(request: Policies.SetDefaultPolicyVersionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Policies.SetDefaultPolicyVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the specified version of the specified policy as the policy's default (operative) version. This action affects all certificates to which the policy is attached. To list the principals the policy is attached to, use the ListPrincipalPolicies action.

Requires permission to access the SetDefaultPolicyVersion action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.setDefaultPolicyVersion({
    policyName: "some example string",
    policyVersionId: "some example string",
  });
} catch (err) {
  // TODO: Handle 'err' of type Policies.SetDefaultPolicyVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .setDefaultPolicyVersion({ policyName: "some example string", policyVersionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyName</code> | <code>string</code> | The policy name. |
| <code>policyVersionId</code> | <code>string</code> | The policy version ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.setDefaultPolicyVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.SetDefaultPolicyVersionError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.setDefaultPolicyVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.SetDefaultPolicyVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PolicyPrincipals

> Source: [PolicyPrincipals](src/resources/policy-principals.ts)

<details>
<summary><code>listPolicyPrincipals(request: PolicyPrincipals.ListPolicyPrincipalsRequest, options?: RequestOptions): ApiPromise&lt;ListPolicyPrincipalsResponse, PolicyPrincipals.ListPolicyPrincipalsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the principals associated with the specified policy.

Note: This action is deprecated and works as expected for backward compatibility, but we won't add enhancements. Use ListTargetsForPolicy instead.

Requires permission to access the ListPolicyPrincipals action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policyPrincipals.listPolicyPrincipals({
    xAmznIotPolicy: "some example string",
  });
  // TODO: Handle 'response' of type ListPolicyPrincipalsResponse
} catch (err) {
  // TODO: Handle 'err' of type PolicyPrincipals.ListPolicyPrincipalsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policyPrincipals
  .listPolicyPrincipals({ xAmznIotPolicy: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPolicyPrincipalsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>marker?</code> | <code>string</code> | The marker for the next set of results. |
| <code>pageSize?</code> | <code>number</code> | The result page size. |
| <code>isAscendingOrder?</code> | <code>boolean</code> | Specifies the order for results. If true, the results are returned in ascending creation order. |
| <code>xAmznIotPolicy</code> | <code>string</code> | The policy name. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policyPrincipals.listPolicyPrincipals(request)`

- **OnSuccess**: <code>[ListPolicyPrincipalsResponse](src/models/list-policy-principals-response.ts)</code>
- **OnError**: throws <code>[PolicyPrincipals.ListPolicyPrincipalsError](src/resources/policy-principals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policyPrincipals.listPolicyPrincipals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPolicyPrincipalsResponse, PolicyPrincipals.ListPolicyPrincipalsError&gt;</code>, with `result.value` of type <code>[ListPolicyPrincipalsResponse](src/models/list-policy-principals-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PolicyTargets

> Source: [PolicyTargets](src/resources/policy-targets.ts)

<details>
<summary><code>listTargetsForPolicy(request: PolicyTargets.ListTargetsForPolicyRequest, options?: RequestOptions): ApiPromise&lt;ListTargetsForPolicyResponse, PolicyTargets.ListTargetsForPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List targets for the specified policy.

Requires permission to access the ListTargetsForPolicy action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policyTargets.listTargetsForPolicy({ policyName: "some example string" });
  // TODO: Handle 'response' of type ListTargetsForPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type PolicyTargets.ListTargetsForPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policyTargets
  .listTargetsForPolicy({ policyName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTargetsForPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyName</code> | <code>string</code> | The policy name. |
| <code>marker?</code> | <code>string</code> | A marker used to get the next set of results. |
| <code>pageSize?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policyTargets.listTargetsForPolicy(request)`

- **OnSuccess**: <code>[ListTargetsForPolicyResponse](src/models/list-targets-for-policy-response.ts)</code>
- **OnError**: throws <code>[PolicyTargets.ListTargetsForPolicyError](src/resources/policy-targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policyTargets.listTargetsForPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTargetsForPolicyResponse, PolicyTargets.ListTargetsForPolicyError&gt;</code>, with `result.value` of type <code>[ListTargetsForPolicyResponse](src/models/list-targets-for-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PrincipalPolicies

> Source: [PrincipalPolicies](src/resources/principal-policies.ts)

<details>
<summary><code>attachPrincipalPolicy(request: PrincipalPolicies.AttachPrincipalPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, PrincipalPolicies.AttachPrincipalPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches the specified policy to the specified principal (certificate or other credential).

Note: This action is deprecated and works as expected for backward compatibility, but we won't add enhancements. Use AttachPolicy instead.

Requires permission to access the AttachPrincipalPolicy action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.principalPolicies.attachPrincipalPolicy({
    policyName: "some example string",
    xAmznIotPrincipal: "some example string",
  });
} catch (err) {
  // TODO: Handle 'err' of type PrincipalPolicies.AttachPrincipalPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.principalPolicies
  .attachPrincipalPolicy({ policyName: "some example string", xAmznIotPrincipal: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyName</code> | <code>string</code> | The policy name. |
| <code>xAmznIotPrincipal</code> | <code>string</code> | The principal, which can be a certificate ARN (as returned from the CreateCertificate operation) or an Amazon Cognito ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.principalPolicies.attachPrincipalPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PrincipalPolicies.AttachPrincipalPolicyError](src/resources/principal-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.principalPolicies.attachPrincipalPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PrincipalPolicies.AttachPrincipalPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachPrincipalPolicy(request: PrincipalPolicies.DetachPrincipalPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, PrincipalPolicies.DetachPrincipalPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified policy from the specified certificate.

Note: This action is deprecated and works as expected for backward compatibility, but we won't add enhancements. Use DetachPolicy instead.

Requires permission to access the DetachPrincipalPolicy action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.principalPolicies.detachPrincipalPolicy({
    policyName: "some example string",
    xAmznIotPrincipal: "some example string",
  });
} catch (err) {
  // TODO: Handle 'err' of type PrincipalPolicies.DetachPrincipalPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.principalPolicies
  .detachPrincipalPolicy({ policyName: "some example string", xAmznIotPrincipal: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyName</code> | <code>string</code> | The name of the policy to detach. |
| <code>xAmznIotPrincipal</code> | <code>string</code> | <p>The principal.</p> <p>Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).</p> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.principalPolicies.detachPrincipalPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PrincipalPolicies.DetachPrincipalPolicyError](src/resources/principal-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.principalPolicies.detachPrincipalPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PrincipalPolicies.DetachPrincipalPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPrincipalPolicies(request: PrincipalPolicies.ListPrincipalPoliciesRequest, options?: RequestOptions): ApiPromise&lt;ListPrincipalPoliciesResponse, PrincipalPolicies.ListPrincipalPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the policies attached to the specified principal. If you use an Cognito identity, the ID must be in AmazonCognito Identity format.

Note: This action is deprecated and works as expected for backward compatibility, but we won't add enhancements. Use ListAttachedPolicies instead.

Requires permission to access the ListPrincipalPolicies action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.principalPolicies.listPrincipalPolicies({
    xAmznIotPrincipal: "some example string",
  });
  // TODO: Handle 'response' of type ListPrincipalPoliciesResponse
} catch (err) {
  // TODO: Handle 'err' of type PrincipalPolicies.ListPrincipalPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.principalPolicies
  .listPrincipalPolicies({ xAmznIotPrincipal: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPrincipalPoliciesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>marker?</code> | <code>string</code> | The marker for the next set of results. |
| <code>pageSize?</code> | <code>number</code> | The result page size. |
| <code>isAscendingOrder?</code> | <code>boolean</code> | Specifies the order for results. If true, results are returned in ascending creation order. |
| <code>xAmznIotPrincipal</code> | <code>string</code> | The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>). |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.principalPolicies.listPrincipalPolicies(request)`

- **OnSuccess**: <code>[ListPrincipalPoliciesResponse](src/models/list-principal-policies-response.ts)</code>
- **OnError**: throws <code>[PrincipalPolicies.ListPrincipalPoliciesError](src/resources/principal-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.principalPolicies.listPrincipalPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPrincipalPoliciesResponse, PrincipalPolicies.ListPrincipalPoliciesError&gt;</code>, with `result.value` of type <code>[ListPrincipalPoliciesResponse](src/models/list-principal-policies-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Principals

> Source: [Principals](src/resources/principals.ts)

<details>
<summary><code>listPrincipalThings(request: Principals.ListPrincipalThingsRequest, options?: RequestOptions): ApiPromise&lt;ListPrincipalThingsResponse, Principals.ListPrincipalThingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the things associated with the specified principal. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.

Requires permission to access the ListPrincipalThings action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.principals.listPrincipalThings({ xAmznPrincipal: "some example string" });
  // TODO: Handle 'response' of type ListPrincipalThingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Principals.ListPrincipalThingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.principals
  .listPrincipalThings({ xAmznPrincipal: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPrincipalThingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in this operation. |
| <code>xAmznPrincipal</code> | <code>string</code> | The principal. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.principals.listPrincipalThings(request)`

- **OnSuccess**: <code>[ListPrincipalThingsResponse](src/models/list-principal-things-response.ts)</code>
- **OnError**: throws <code>[Principals.ListPrincipalThingsError](src/resources/principals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.principals.listPrincipalThings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPrincipalThingsResponse, Principals.ListPrincipalThingsError&gt;</code>, with `result.value` of type <code>[ListPrincipalThingsResponse](src/models/list-principal-things-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProvisioningTemplates

> Source: [ProvisioningTemplates](src/resources/provisioning-templates.ts)

<details>
<summary><code>createProvisioningClaim(request: ProvisioningTemplates.CreateProvisioningClaimRequest, options?: RequestOptions): ApiPromise&lt;CreateProvisioningClaimResponse, ProvisioningTemplates.CreateProvisioningClaimError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a provisioning claim.

Requires permission to access the CreateProvisioningClaim action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.provisioningTemplates.createProvisioningClaim({
    templateName: "some example string",
  });
  // TODO: Handle 'response' of type CreateProvisioningClaimResponse
} catch (err) {
  // TODO: Handle 'err' of type ProvisioningTemplates.CreateProvisioningClaimError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.provisioningTemplates
  .createProvisioningClaim({ templateName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateProvisioningClaimResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>templateName</code> | <code>string</code> | The name of the provisioning template to use. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.provisioningTemplates.createProvisioningClaim(request)`

- **OnSuccess**: <code>[CreateProvisioningClaimResponse](src/models/create-provisioning-claim-response.ts)</code>
- **OnError**: throws <code>[ProvisioningTemplates.CreateProvisioningClaimError](src/resources/provisioning-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.provisioningTemplates.createProvisioningClaim(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateProvisioningClaimResponse, ProvisioningTemplates.CreateProvisioningClaimError&gt;</code>, with `result.value` of type <code>[CreateProvisioningClaimResponse](src/models/create-provisioning-claim-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createProvisioningTemplate(request: ProvisioningTemplates.CreateProvisioningTemplateRequest, options?: RequestOptions): ApiPromise&lt;CreateProvisioningTemplateResponse, ProvisioningTemplates.CreateProvisioningTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a provisioning template.

Requires permission to access the CreateProvisioningTemplate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.provisioningTemplates.createProvisioningTemplate({
    body: {
      templateName: "some example string",
      templateBody: "some example string",
      provisioningRoleArn: "some example string",
    },
  });
  // TODO: Handle 'response' of type CreateProvisioningTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type ProvisioningTemplates.CreateProvisioningTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.provisioningTemplates
  .createProvisioningTemplate({
    body: {
      templateName: "some example string",
      templateBody: "some example string",
      provisioningRoleArn: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateProvisioningTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ProvisioningTemplatesRequest](src/models/provisioning-templates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.provisioningTemplates.createProvisioningTemplate(request)`

- **OnSuccess**: <code>[CreateProvisioningTemplateResponse](src/models/create-provisioning-template-response.ts)</code>
- **OnError**: throws <code>[ProvisioningTemplates.CreateProvisioningTemplateError](src/resources/provisioning-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.provisioningTemplates.createProvisioningTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateProvisioningTemplateResponse, ProvisioningTemplates.CreateProvisioningTemplateError&gt;</code>, with `result.value` of type <code>[CreateProvisioningTemplateResponse](src/models/create-provisioning-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createProvisioningTemplateVersion(request: ProvisioningTemplates.CreateProvisioningTemplateVersionRequest, options?: RequestOptions): ApiPromise&lt;CreateProvisioningTemplateVersionResponse, ProvisioningTemplates.CreateProvisioningTemplateVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new version of a provisioning template.

Requires permission to access the CreateProvisioningTemplateVersion action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.provisioningTemplates.createProvisioningTemplateVersion({
    templateName: "some example string",
    body: { templateBody: "some example string" },
  });
  // TODO: Handle 'response' of type CreateProvisioningTemplateVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type ProvisioningTemplates.CreateProvisioningTemplateVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.provisioningTemplates
  .createProvisioningTemplateVersion({
    templateName: "some example string",
    body: { templateBody: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateProvisioningTemplateVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>templateName</code> | <code>string</code> | The name of the provisioning template. |
| <code>setAsDefault?</code> | <code>boolean</code> | Sets a fleet provision template version as the default version. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ProvisioningTemplatesVersionsRequest](src/models/provisioning-templates-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.provisioningTemplates.createProvisioningTemplateVersion(request)`

- **OnSuccess**: <code>[CreateProvisioningTemplateVersionResponse](src/models/create-provisioning-template-version-response.ts)</code>
- **OnError**: throws <code>[ProvisioningTemplates.CreateProvisioningTemplateVersionError](src/resources/provisioning-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.provisioningTemplates.createProvisioningTemplateVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateProvisioningTemplateVersionResponse, ProvisioningTemplates.CreateProvisioningTemplateVersionError&gt;</code>, with `result.value` of type <code>[CreateProvisioningTemplateVersionResponse](src/models/create-provisioning-template-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProvisioningTemplate(request: ProvisioningTemplates.DeleteProvisioningTemplateRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ProvisioningTemplates.DeleteProvisioningTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a provisioning template.

Requires permission to access the DeleteProvisioningTemplate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.provisioningTemplates.deleteProvisioningTemplate({
    templateName: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ProvisioningTemplates.DeleteProvisioningTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.provisioningTemplates
  .deleteProvisioningTemplate({ templateName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>templateName</code> | <code>string</code> | The name of the fleet provision template to delete. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.provisioningTemplates.deleteProvisioningTemplate(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ProvisioningTemplates.DeleteProvisioningTemplateError](src/resources/provisioning-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.provisioningTemplates.deleteProvisioningTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ProvisioningTemplates.DeleteProvisioningTemplateError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProvisioningTemplateVersion(request: ProvisioningTemplates.DeleteProvisioningTemplateVersionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ProvisioningTemplates.DeleteProvisioningTemplateVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a provisioning template version.

Requires permission to access the DeleteProvisioningTemplateVersion action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.provisioningTemplates.deleteProvisioningTemplateVersion({
    templateName: "some example string",
    versionId: 1,
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ProvisioningTemplates.DeleteProvisioningTemplateVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.provisioningTemplates
  .deleteProvisioningTemplateVersion({ templateName: "some example string", versionId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>templateName</code> | <code>string</code> | The name of the provisioning template version to delete. |
| <code>versionId</code> | <code>number</code> | The provisioning template version ID to delete. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.provisioningTemplates.deleteProvisioningTemplateVersion(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ProvisioningTemplates.DeleteProvisioningTemplateVersionError](src/resources/provisioning-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.provisioningTemplates.deleteProvisioningTemplateVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ProvisioningTemplates.DeleteProvisioningTemplateVersionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeProvisioningTemplate(request: ProvisioningTemplates.DescribeProvisioningTemplateRequest, options?: RequestOptions): ApiPromise&lt;DescribeProvisioningTemplateResponse, ProvisioningTemplates.DescribeProvisioningTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a provisioning template.

Requires permission to access the DescribeProvisioningTemplate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.provisioningTemplates.describeProvisioningTemplate({
    templateName: "some example string",
  });
  // TODO: Handle 'response' of type DescribeProvisioningTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type ProvisioningTemplates.DescribeProvisioningTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.provisioningTemplates
  .describeProvisioningTemplate({ templateName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeProvisioningTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>templateName</code> | <code>string</code> | The name of the provisioning template. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.provisioningTemplates.describeProvisioningTemplate(request)`

- **OnSuccess**: <code>[DescribeProvisioningTemplateResponse](src/models/describe-provisioning-template-response.ts)</code>
- **OnError**: throws <code>[ProvisioningTemplates.DescribeProvisioningTemplateError](src/resources/provisioning-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.provisioningTemplates.describeProvisioningTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeProvisioningTemplateResponse, ProvisioningTemplates.DescribeProvisioningTemplateError&gt;</code>, with `result.value` of type <code>[DescribeProvisioningTemplateResponse](src/models/describe-provisioning-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeProvisioningTemplateVersion(request: ProvisioningTemplates.DescribeProvisioningTemplateVersionRequest, options?: RequestOptions): ApiPromise&lt;DescribeProvisioningTemplateVersionResponse, ProvisioningTemplates.DescribeProvisioningTemplateVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a provisioning template version.

Requires permission to access the DescribeProvisioningTemplateVersion action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.provisioningTemplates.describeProvisioningTemplateVersion({
    templateName: "some example string",
    versionId: 1,
  });
  // TODO: Handle 'response' of type DescribeProvisioningTemplateVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type ProvisioningTemplates.DescribeProvisioningTemplateVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.provisioningTemplates
  .describeProvisioningTemplateVersion({ templateName: "some example string", versionId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeProvisioningTemplateVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>templateName</code> | <code>string</code> | The template name. |
| <code>versionId</code> | <code>number</code> | The provisioning template version ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.provisioningTemplates.describeProvisioningTemplateVersion(request)`

- **OnSuccess**: <code>[DescribeProvisioningTemplateVersionResponse](src/models/describe-provisioning-template-version-response.ts)</code>
- **OnError**: throws <code>[ProvisioningTemplates.DescribeProvisioningTemplateVersionError](src/resources/provisioning-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.provisioningTemplates.describeProvisioningTemplateVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeProvisioningTemplateVersionResponse, ProvisioningTemplates.DescribeProvisioningTemplateVersionError&gt;</code>, with `result.value` of type <code>[DescribeProvisioningTemplateVersionResponse](src/models/describe-provisioning-template-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProvisioningTemplateVersions(request: ProvisioningTemplates.ListProvisioningTemplateVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListProvisioningTemplateVersionsResponse, ProvisioningTemplates.ListProvisioningTemplateVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A list of provisioning template versions.

Requires permission to access the ListProvisioningTemplateVersions action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.provisioningTemplates.listProvisioningTemplateVersions({
    templateName: "some example string",
  });
  // TODO: Handle 'response' of type ListProvisioningTemplateVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type ProvisioningTemplates.ListProvisioningTemplateVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.provisioningTemplates
  .listProvisioningTemplateVersions({ templateName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProvisioningTemplateVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>templateName</code> | <code>string</code> | The name of the provisioning template. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>nextToken?</code> | <code>string</code> | A token to retrieve the next set of results. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.provisioningTemplates.listProvisioningTemplateVersions(request)`

- **OnSuccess**: <code>[ListProvisioningTemplateVersionsResponse](src/models/list-provisioning-template-versions-response.ts)</code>
- **OnError**: throws <code>[ProvisioningTemplates.ListProvisioningTemplateVersionsError](src/resources/provisioning-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.provisioningTemplates.listProvisioningTemplateVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProvisioningTemplateVersionsResponse, ProvisioningTemplates.ListProvisioningTemplateVersionsError&gt;</code>, with `result.value` of type <code>[ListProvisioningTemplateVersionsResponse](src/models/list-provisioning-template-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProvisioningTemplates(request?: ProvisioningTemplates.ListProvisioningTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListProvisioningTemplatesResponse, ProvisioningTemplates.ListProvisioningTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the provisioning templates in your Amazon Web Services account.

Requires permission to access the ListProvisioningTemplates action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.provisioningTemplates.listProvisioningTemplates();
  // TODO: Handle 'response' of type ListProvisioningTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type ProvisioningTemplates.ListProvisioningTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.provisioningTemplates.listProvisioningTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProvisioningTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>nextToken?</code> | <code>string</code> | A token to retrieve the next set of results. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.provisioningTemplates.listProvisioningTemplates(request)`

- **OnSuccess**: <code>[ListProvisioningTemplatesResponse](src/models/list-provisioning-templates-response.ts)</code>
- **OnError**: throws <code>[ProvisioningTemplates.ListProvisioningTemplatesError](src/resources/provisioning-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.provisioningTemplates.listProvisioningTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProvisioningTemplatesResponse, ProvisioningTemplates.ListProvisioningTemplatesError&gt;</code>, with `result.value` of type <code>[ListProvisioningTemplatesResponse](src/models/list-provisioning-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProvisioningTemplate(request: ProvisioningTemplates.UpdateProvisioningTemplateRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ProvisioningTemplates.UpdateProvisioningTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a provisioning template.

Requires permission to access the UpdateProvisioningTemplate action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.provisioningTemplates.updateProvisioningTemplate({
    templateName: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ProvisioningTemplates.UpdateProvisioningTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.provisioningTemplates
  .updateProvisioningTemplate({ templateName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>templateName</code> | <code>string</code> | The name of the provisioning template. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ProvisioningTemplatesRequestUpdateProvisioningTemplate](src/models/provisioning-templates-request-update-provisioning-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.provisioningTemplates.updateProvisioningTemplate(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ProvisioningTemplates.UpdateProvisioningTemplateError](src/resources/provisioning-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.provisioningTemplates.updateProvisioningTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ProvisioningTemplates.UpdateProvisioningTemplateError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Registrationcode

> Source: [Registrationcode](src/resources/registrationcode.ts)

<details>
<summary><code>deleteRegistrationCode(request?: Registrationcode.DeleteRegistrationCodeRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Registrationcode.DeleteRegistrationCodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a CA certificate registration code.

Requires permission to access the DeleteRegistrationCode action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.registrationcode.deleteRegistrationCode();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Registrationcode.DeleteRegistrationCodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.registrationcode.deleteRegistrationCode().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.registrationcode.deleteRegistrationCode(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Registrationcode.DeleteRegistrationCodeError](src/resources/registrationcode.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.registrationcode.deleteRegistrationCode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Registrationcode.DeleteRegistrationCodeError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRegistrationCode(request?: Registrationcode.GetRegistrationCodeRequest, options?: RequestOptions): ApiPromise&lt;GetRegistrationCodeResponse, Registrationcode.GetRegistrationCodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a registration code used to register a CA certificate with IoT.

Requires permission to access the GetRegistrationCode action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.registrationcode.getRegistrationCode();
  // TODO: Handle 'response' of type GetRegistrationCodeResponse
} catch (err) {
  // TODO: Handle 'err' of type Registrationcode.GetRegistrationCodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.registrationcode.getRegistrationCode().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRegistrationCodeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.registrationcode.getRegistrationCode(request)`

- **OnSuccess**: <code>[GetRegistrationCodeResponse](src/models/get-registration-code-response.ts)</code>
- **OnError**: throws <code>[Registrationcode.GetRegistrationCodeError](src/resources/registrationcode.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.registrationcode.getRegistrationCode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRegistrationCodeResponse, Registrationcode.GetRegistrationCodeError&gt;</code>, with `result.value` of type <code>[GetRegistrationCodeResponse](src/models/get-registration-code-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RejectCertificateTransfer

> Source: [RejectCertificateTransfer](src/resources/reject-certificate-transfer.ts)

<details>
<summary><code>rejectCertificateTransfer(request: RejectCertificateTransfer.RejectCertificateTransferRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RejectCertificateTransfer.RejectCertificateTransferError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rejects a pending certificate transfer. After IoT rejects a certificate transfer, the certificate status changes from PENDING_TRANSFER to INACTIVE.

To check for pending certificate transfers, call ListCertificates to enumerate your certificates.

This operation can only be called by the transfer destination. After it is called, the certificate will be returned to the source's account in the INACTIVE state.

Requires permission to access the RejectCertificateTransfer action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rejectCertificateTransfer.rejectCertificateTransfer({
    certificateId: "some example string",
    body: {},
  });
} catch (err) {
  // TODO: Handle 'err' of type RejectCertificateTransfer.RejectCertificateTransferError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rejectCertificateTransfer
  .rejectCertificateTransfer({ certificateId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>certificateId</code> | <code>string</code> | The ID of the certificate. (The last part of the certificate ARN contains the certificate ID.) |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[RejectCertificateTransferRequest](src/models/reject-certificate-transfer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rejectCertificateTransfer.rejectCertificateTransfer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RejectCertificateTransfer.RejectCertificateTransferError](src/resources/reject-certificate-transfer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rejectCertificateTransfer.rejectCertificateTransfer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RejectCertificateTransfer.RejectCertificateTransferError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RoleAliases

> Source: [RoleAliases](src/resources/role-aliases.ts)

<details>
<summary><code>createRoleAlias(request: RoleAliases.CreateRoleAliasRequest, options?: RequestOptions): ApiPromise&lt;CreateRoleAliasResponse, RoleAliases.CreateRoleAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a role alias.

Requires permission to access the CreateRoleAlias action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.roleAliases.createRoleAlias({
    roleAlias: "some example string",
    body: { roleArn: "some example string" },
  });
  // TODO: Handle 'response' of type CreateRoleAliasResponse
} catch (err) {
  // TODO: Handle 'err' of type RoleAliases.CreateRoleAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roleAliases
  .createRoleAlias({ roleAlias: "some example string", body: { roleArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRoleAliasResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>roleAlias</code> | <code>string</code> | The role alias that points to a role ARN. This allows you to change the role without having to update the device. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[RoleAliasesRequest](src/models/role-aliases-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roleAliases.createRoleAlias(request)`

- **OnSuccess**: <code>[CreateRoleAliasResponse](src/models/create-role-alias-response.ts)</code>
- **OnError**: throws <code>[RoleAliases.CreateRoleAliasError](src/resources/role-aliases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roleAliases.createRoleAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRoleAliasResponse, RoleAliases.CreateRoleAliasError&gt;</code>, with `result.value` of type <code>[CreateRoleAliasResponse](src/models/create-role-alias-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRoleAlias(request: RoleAliases.DeleteRoleAliasRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, RoleAliases.DeleteRoleAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a role alias

Requires permission to access the DeleteRoleAlias action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.roleAliases.deleteRoleAlias({ roleAlias: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type RoleAliases.DeleteRoleAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roleAliases.deleteRoleAlias({ roleAlias: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>roleAlias</code> | <code>string</code> | The role alias to delete. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roleAliases.deleteRoleAlias(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[RoleAliases.DeleteRoleAliasError](src/resources/role-aliases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roleAliases.deleteRoleAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, RoleAliases.DeleteRoleAliasError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRoleAlias(request: RoleAliases.DescribeRoleAliasRequest, options?: RequestOptions): ApiPromise&lt;DescribeRoleAliasResponse, RoleAliases.DescribeRoleAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a role alias.

Requires permission to access the DescribeRoleAlias action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.roleAliases.describeRoleAlias({ roleAlias: "some example string" });
  // TODO: Handle 'response' of type DescribeRoleAliasResponse
} catch (err) {
  // TODO: Handle 'err' of type RoleAliases.DescribeRoleAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roleAliases.describeRoleAlias({ roleAlias: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeRoleAliasResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>roleAlias</code> | <code>string</code> | The role alias to describe. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roleAliases.describeRoleAlias(request)`

- **OnSuccess**: <code>[DescribeRoleAliasResponse](src/models/describe-role-alias-response.ts)</code>
- **OnError**: throws <code>[RoleAliases.DescribeRoleAliasError](src/resources/role-aliases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roleAliases.describeRoleAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeRoleAliasResponse, RoleAliases.DescribeRoleAliasError&gt;</code>, with `result.value` of type <code>[DescribeRoleAliasResponse](src/models/describe-role-alias-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRoleAliases(request?: RoleAliases.ListRoleAliasesRequest, options?: RequestOptions): ApiPromise&lt;ListRoleAliasesResponse, RoleAliases.ListRoleAliasesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the role aliases registered in your account.

Requires permission to access the ListRoleAliases action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.roleAliases.listRoleAliases();
  // TODO: Handle 'response' of type ListRoleAliasesResponse
} catch (err) {
  // TODO: Handle 'err' of type RoleAliases.ListRoleAliasesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roleAliases.listRoleAliases().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRoleAliasesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pageSize?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>marker?</code> | <code>string</code> | A marker used to get the next set of results. |
| <code>isAscendingOrder?</code> | <code>boolean</code> | Return the list of role aliases in ascending alphabetical order. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roleAliases.listRoleAliases(request)`

- **OnSuccess**: <code>[ListRoleAliasesResponse](src/models/list-role-aliases-response.ts)</code>
- **OnError**: throws <code>[RoleAliases.ListRoleAliasesError](src/resources/role-aliases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roleAliases.listRoleAliases(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRoleAliasesResponse, RoleAliases.ListRoleAliasesError&gt;</code>, with `result.value` of type <code>[ListRoleAliasesResponse](src/models/list-role-aliases-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRoleAlias(request: RoleAliases.UpdateRoleAliasRequest, options?: RequestOptions): ApiPromise&lt;UpdateRoleAliasResponse, RoleAliases.UpdateRoleAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a role alias.

Requires permission to access the UpdateRoleAlias action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.roleAliases.updateRoleAlias({ roleAlias: "some example string", body: {} });
  // TODO: Handle 'response' of type UpdateRoleAliasResponse
} catch (err) {
  // TODO: Handle 'err' of type RoleAliases.UpdateRoleAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roleAliases
  .updateRoleAlias({ roleAlias: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRoleAliasResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>roleAlias</code> | <code>string</code> | The role alias to update. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[RoleAliasesRequestUpdateRoleAlias](src/models/role-aliases-request-update-role-alias.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roleAliases.updateRoleAlias(request)`

- **OnSuccess**: <code>[UpdateRoleAliasResponse](src/models/update-role-alias-response.ts)</code>
- **OnError**: throws <code>[RoleAliases.UpdateRoleAliasError](src/resources/role-aliases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roleAliases.updateRoleAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRoleAliasResponse, RoleAliases.UpdateRoleAliasError&gt;</code>, with `result.value` of type <code>[UpdateRoleAliasResponse](src/models/update-role-alias-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Rules

> Source: [Rules](src/resources/rules.ts)

<details>
<summary><code>createTopicRule(request: Rules.CreateTopicRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Rules.CreateTopicRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a rule. Creating rules is an administrator-level action. Any user who has permission to create rules will be able to access data processed by the rule.

Requires permission to access the CreateTopicRule action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.createTopicRule({ ruleName: "some example string", body: { topicRulePayload: {} } });
} catch (err) {
  // TODO: Handle 'err' of type Rules.CreateTopicRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .createTopicRule({ ruleName: "some example string", body: { topicRulePayload: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ruleName</code> | <code>string</code> | The name of the rule. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>xAmzTagging?</code> | <code>string</code> | <p>Metadata which can be used to manage the topic rule.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: --tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note> |
| <code>body</code> | <code>[RulesRequest](src/models/rules-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.createTopicRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.CreateTopicRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.createTopicRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.CreateTopicRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTopicRule(request: Rules.DeleteTopicRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Rules.DeleteTopicRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the rule.

Requires permission to access the DeleteTopicRule action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.deleteTopicRule({ ruleName: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Rules.DeleteTopicRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules.deleteTopicRule({ ruleName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ruleName</code> | <code>string</code> | The name of the rule. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.deleteTopicRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.DeleteTopicRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.deleteTopicRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.DeleteTopicRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableTopicRule(request: Rules.DisableTopicRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Rules.DisableTopicRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables the rule.

Requires permission to access the DisableTopicRule action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.disableTopicRule({ ruleName: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Rules.DisableTopicRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules.disableTopicRule({ ruleName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ruleName</code> | <code>string</code> | The name of the rule to disable. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.disableTopicRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.DisableTopicRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.disableTopicRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.DisableTopicRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableTopicRule(request: Rules.EnableTopicRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Rules.EnableTopicRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables the rule.

Requires permission to access the EnableTopicRule action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.enableTopicRule({ ruleName: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Rules.EnableTopicRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules.enableTopicRule({ ruleName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ruleName</code> | <code>string</code> | The name of the topic rule to enable. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.enableTopicRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.EnableTopicRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.enableTopicRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.EnableTopicRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTopicRule(request: Rules.GetTopicRuleRequest, options?: RequestOptions): ApiPromise&lt;GetTopicRuleResponse, Rules.GetTopicRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the rule.

Requires permission to access the GetTopicRule action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rules.getTopicRule({ ruleName: "some example string" });
  // TODO: Handle 'response' of type GetTopicRuleResponse
} catch (err) {
  // TODO: Handle 'err' of type Rules.GetTopicRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules.getTopicRule({ ruleName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTopicRuleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ruleName</code> | <code>string</code> | The name of the rule. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.getTopicRule(request)`

- **OnSuccess**: <code>[GetTopicRuleResponse](src/models/get-topic-rule-response.ts)</code>
- **OnError**: throws <code>[Rules.GetTopicRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.getTopicRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTopicRuleResponse, Rules.GetTopicRuleError&gt;</code>, with `result.value` of type <code>[GetTopicRuleResponse](src/models/get-topic-rule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTopicRules(request?: Rules.ListTopicRulesRequest, options?: RequestOptions): ApiPromise&lt;ListTopicRulesResponse, Rules.ListTopicRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the rules for the specific topic.

Requires permission to access the ListTopicRules action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rules.listTopicRules();
  // TODO: Handle 'response' of type ListTopicRulesResponse
} catch (err) {
  // TODO: Handle 'err' of type Rules.ListTopicRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules.listTopicRules().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTopicRulesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>topic?</code> | <code>string</code> | The topic. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>ruleDisabled?</code> | <code>boolean</code> | Specifies whether the rule is disabled. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.listTopicRules(request)`

- **OnSuccess**: <code>[ListTopicRulesResponse](src/models/list-topic-rules-response.ts)</code>
- **OnError**: throws <code>[Rules.ListTopicRulesError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.listTopicRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTopicRulesResponse, Rules.ListTopicRulesError&gt;</code>, with `result.value` of type <code>[ListTopicRulesResponse](src/models/list-topic-rules-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>replaceTopicRule(request: Rules.ReplaceTopicRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Rules.ReplaceTopicRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces the rule. You must specify all parameters for the new rule. Creating rules is an administrator-level action. Any user who has permission to create rules will be able to access data processed by the rule.

Requires permission to access the ReplaceTopicRule action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.replaceTopicRule({ ruleName: "some example string", body: { topicRulePayload: {} } });
} catch (err) {
  // TODO: Handle 'err' of type Rules.ReplaceTopicRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .replaceTopicRule({ ruleName: "some example string", body: { topicRulePayload: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ruleName</code> | <code>string</code> | The name of the rule. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[RulesRequest](src/models/rules-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.replaceTopicRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.ReplaceTopicRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.replaceTopicRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.ReplaceTopicRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SecurityProfileBehaviors

> Source: [SecurityProfileBehaviors](src/resources/security-profile-behaviors.ts)

<details>
<summary><code>validateSecurityProfileBehaviors(request: SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsRequest, options?: RequestOptions): ApiPromise&lt;ValidateSecurityProfileBehaviorsResponse, SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Validates a Device Defender security profile behaviors specification.

Requires permission to access the ValidateSecurityProfileBehaviors action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.securityProfileBehaviors.validateSecurityProfileBehaviors({
    body: { behaviors: [{ name: "some example string" }] },
  });
  // TODO: Handle 'response' of type ValidateSecurityProfileBehaviorsResponse
} catch (err) {
  // TODO: Handle 'err' of type SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityProfileBehaviors
  .validateSecurityProfileBehaviors({ body: { behaviors: [{ name: "some example string" }] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ValidateSecurityProfileBehaviorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[SecurityProfileBehaviorsValidateRequest](src/models/security-profile-behaviors-validate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityProfileBehaviors.validateSecurityProfileBehaviors(request)`

- **OnSuccess**: <code>[ValidateSecurityProfileBehaviorsResponse](src/models/validate-security-profile-behaviors-response.ts)</code>
- **OnError**: throws <code>[SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError](src/resources/security-profile-behaviors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityProfileBehaviors.validateSecurityProfileBehaviors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ValidateSecurityProfileBehaviorsResponse, SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError&gt;</code>, with `result.value` of type <code>[ValidateSecurityProfileBehaviorsResponse](src/models/validate-security-profile-behaviors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SecurityProfiles

> Source: [SecurityProfiles](src/resources/security-profiles.ts)

<details>
<summary><code>attachSecurityProfile(request: SecurityProfiles.AttachSecurityProfileRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, SecurityProfiles.AttachSecurityProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a Device Defender security profile with a thing group or this account. Each thing group or account can have up to five security profiles associated with it.

Requires permission to access the AttachSecurityProfile action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.securityProfiles.attachSecurityProfile({
    securityProfileName: "some example string",
    securityProfileTargetArn: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type SecurityProfiles.AttachSecurityProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityProfiles
  .attachSecurityProfile({
    securityProfileName: "some example string",
    securityProfileTargetArn: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>securityProfileName</code> | <code>string</code> | The security profile that is attached. |
| <code>securityProfileTargetArn</code> | <code>string</code> | The ARN of the target (thing group) to which the security profile is attached. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityProfiles.attachSecurityProfile(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[SecurityProfiles.AttachSecurityProfileError](src/resources/security-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityProfiles.attachSecurityProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, SecurityProfiles.AttachSecurityProfileError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSecurityProfile(request: SecurityProfiles.CreateSecurityProfileRequest, options?: RequestOptions): ApiPromise&lt;CreateSecurityProfileResponse, SecurityProfiles.CreateSecurityProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Device Defender security profile.

Requires permission to access the CreateSecurityProfile action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.securityProfiles.createSecurityProfile({
    securityProfileName: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type CreateSecurityProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type SecurityProfiles.CreateSecurityProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityProfiles
  .createSecurityProfile({ securityProfileName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSecurityProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>securityProfileName</code> | <code>string</code> | The name you are giving to the security profile. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[SecurityProfilesRequest](src/models/security-profiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityProfiles.createSecurityProfile(request)`

- **OnSuccess**: <code>[CreateSecurityProfileResponse](src/models/create-security-profile-response.ts)</code>
- **OnError**: throws <code>[SecurityProfiles.CreateSecurityProfileError](src/resources/security-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityProfiles.createSecurityProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSecurityProfileResponse, SecurityProfiles.CreateSecurityProfileError&gt;</code>, with `result.value` of type <code>[CreateSecurityProfileResponse](src/models/create-security-profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSecurityProfile(request: SecurityProfiles.DeleteSecurityProfileRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, SecurityProfiles.DeleteSecurityProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Device Defender security profile.

Requires permission to access the DeleteSecurityProfile action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.securityProfiles.deleteSecurityProfile({
    securityProfileName: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type SecurityProfiles.DeleteSecurityProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityProfiles
  .deleteSecurityProfile({ securityProfileName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>securityProfileName</code> | <code>string</code> | The name of the security profile to be deleted. |
| <code>expectedVersion?</code> | <code>number</code> | The expected version of the security profile. A new version is generated whenever the security profile is updated. If you specify a value that is different from the actual version, a <code>VersionConflictException</code> is thrown. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityProfiles.deleteSecurityProfile(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[SecurityProfiles.DeleteSecurityProfileError](src/resources/security-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityProfiles.deleteSecurityProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, SecurityProfiles.DeleteSecurityProfileError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSecurityProfile(request: SecurityProfiles.DescribeSecurityProfileRequest, options?: RequestOptions): ApiPromise&lt;DescribeSecurityProfileResponse, SecurityProfiles.DescribeSecurityProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a Device Defender security profile.

Requires permission to access the DescribeSecurityProfile action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.securityProfiles.describeSecurityProfile({
    securityProfileName: "some example string",
  });
  // TODO: Handle 'response' of type DescribeSecurityProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type SecurityProfiles.DescribeSecurityProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityProfiles
  .describeSecurityProfile({ securityProfileName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeSecurityProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>securityProfileName</code> | <code>string</code> | The name of the security profile whose information you want to get. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityProfiles.describeSecurityProfile(request)`

- **OnSuccess**: <code>[DescribeSecurityProfileResponse](src/models/describe-security-profile-response.ts)</code>
- **OnError**: throws <code>[SecurityProfiles.DescribeSecurityProfileError](src/resources/security-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityProfiles.describeSecurityProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeSecurityProfileResponse, SecurityProfiles.DescribeSecurityProfileError&gt;</code>, with `result.value` of type <code>[DescribeSecurityProfileResponse](src/models/describe-security-profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachSecurityProfile(request: SecurityProfiles.DetachSecurityProfileRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, SecurityProfiles.DetachSecurityProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a Device Defender security profile from a thing group or from this account.

Requires permission to access the DetachSecurityProfile action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.securityProfiles.detachSecurityProfile({
    securityProfileName: "some example string",
    securityProfileTargetArn: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type SecurityProfiles.DetachSecurityProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityProfiles
  .detachSecurityProfile({
    securityProfileName: "some example string",
    securityProfileTargetArn: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>securityProfileName</code> | <code>string</code> | The security profile that is detached. |
| <code>securityProfileTargetArn</code> | <code>string</code> | The ARN of the thing group from which the security profile is detached. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityProfiles.detachSecurityProfile(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[SecurityProfiles.DetachSecurityProfileError](src/resources/security-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityProfiles.detachSecurityProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, SecurityProfiles.DetachSecurityProfileError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSecurityProfiles(request?: SecurityProfiles.ListSecurityProfilesRequest, options?: RequestOptions): ApiPromise&lt;ListSecurityProfilesResponse, SecurityProfiles.ListSecurityProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Device Defender security profiles you've created. You can filter security profiles by dimension or custom metric.

Requires permission to access the ListSecurityProfiles action.

dimensionName and metricName cannot be used in the same request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.securityProfiles.listSecurityProfiles();
  // TODO: Handle 'response' of type ListSecurityProfilesResponse
} catch (err) {
  // TODO: Handle 'err' of type SecurityProfiles.ListSecurityProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityProfiles.listSecurityProfiles().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSecurityProfilesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>dimensionName?</code> | <code>string</code> | A filter to limit results to the security profiles that use the defined dimension. Cannot be used with <code>metricName</code> |
| <code>metricName?</code> | <code>string</code> | The name of the custom metric. Cannot be used with <code>dimensionName</code>. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityProfiles.listSecurityProfiles(request)`

- **OnSuccess**: <code>[ListSecurityProfilesResponse](src/models/list-security-profiles-response.ts)</code>
- **OnError**: throws <code>[SecurityProfiles.ListSecurityProfilesError](src/resources/security-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityProfiles.listSecurityProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSecurityProfilesResponse, SecurityProfiles.ListSecurityProfilesError&gt;</code>, with `result.value` of type <code>[ListSecurityProfilesResponse](src/models/list-security-profiles-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTargetsForSecurityProfile(request: SecurityProfiles.ListTargetsForSecurityProfileRequest, options?: RequestOptions): ApiPromise&lt;ListTargetsForSecurityProfileResponse, SecurityProfiles.ListTargetsForSecurityProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the targets (thing groups) associated with a given Device Defender security profile.

Requires permission to access the ListTargetsForSecurityProfile action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.securityProfiles.listTargetsForSecurityProfile({
    securityProfileName: "some example string",
  });
  // TODO: Handle 'response' of type ListTargetsForSecurityProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type SecurityProfiles.ListTargetsForSecurityProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityProfiles
  .listTargetsForSecurityProfile({ securityProfileName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTargetsForSecurityProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>securityProfileName</code> | <code>string</code> | The security profile. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityProfiles.listTargetsForSecurityProfile(request)`

- **OnSuccess**: <code>[ListTargetsForSecurityProfileResponse](src/models/list-targets-for-security-profile-response.ts)</code>
- **OnError**: throws <code>[SecurityProfiles.ListTargetsForSecurityProfileError](src/resources/security-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityProfiles.listTargetsForSecurityProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTargetsForSecurityProfileResponse, SecurityProfiles.ListTargetsForSecurityProfileError&gt;</code>, with `result.value` of type <code>[ListTargetsForSecurityProfileResponse](src/models/list-targets-for-security-profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSecurityProfile(request: SecurityProfiles.UpdateSecurityProfileRequest, options?: RequestOptions): ApiPromise&lt;UpdateSecurityProfileResponse, SecurityProfiles.UpdateSecurityProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a Device Defender security profile.

Requires permission to access the UpdateSecurityProfile action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.securityProfiles.updateSecurityProfile({
    securityProfileName: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type UpdateSecurityProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type SecurityProfiles.UpdateSecurityProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityProfiles
  .updateSecurityProfile({ securityProfileName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSecurityProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>securityProfileName</code> | <code>string</code> | The name of the security profile you want to update. |
| <code>expectedVersion?</code> | <code>number</code> | The expected version of the security profile. A new version is generated whenever the security profile is updated. If you specify a value that is different from the actual version, a <code>VersionConflictException</code> is thrown. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[SecurityProfilesRequestUpdateSecurityProfile](src/models/security-profiles-request-update-security-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityProfiles.updateSecurityProfile(request)`

- **OnSuccess**: <code>[UpdateSecurityProfileResponse](src/models/update-security-profile-response.ts)</code>
- **OnError**: throws <code>[SecurityProfiles.UpdateSecurityProfileError](src/resources/security-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityProfiles.updateSecurityProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSecurityProfileResponse, SecurityProfiles.UpdateSecurityProfileError&gt;</code>, with `result.value` of type <code>[UpdateSecurityProfileResponse](src/models/update-security-profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SecurityProfilesForTarget

> Source: [SecurityProfilesForTarget](src/resources/security-profiles-for-target.ts)

<details>
<summary><code>listSecurityProfilesForTarget(request: SecurityProfilesForTarget.ListSecurityProfilesForTargetRequest, options?: RequestOptions): ApiPromise&lt;ListSecurityProfilesForTargetResponse, SecurityProfilesForTarget.ListSecurityProfilesForTargetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Device Defender security profiles attached to a target (thing group).

Requires permission to access the ListSecurityProfilesForTarget action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.securityProfilesForTarget.listSecurityProfilesForTarget({
    securityProfileTargetArn: "some example string",
  });
  // TODO: Handle 'response' of type ListSecurityProfilesForTargetResponse
} catch (err) {
  // TODO: Handle 'err' of type SecurityProfilesForTarget.ListSecurityProfilesForTargetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityProfilesForTarget
  .listSecurityProfilesForTarget({ securityProfileTargetArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSecurityProfilesForTargetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>securityProfileTargetArn</code> | <code>string</code> | The ARN of the target (thing group) whose attached security profiles you want to get. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>recursive?</code> | <code>boolean</code> | If true, return child groups too. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityProfilesForTarget.listSecurityProfilesForTarget(request)`

- **OnSuccess**: <code>[ListSecurityProfilesForTargetResponse](src/models/list-security-profiles-for-target-response.ts)</code>
- **OnError**: throws <code>[SecurityProfilesForTarget.ListSecurityProfilesForTargetError](src/resources/security-profiles-for-target.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityProfilesForTarget.listSecurityProfilesForTarget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSecurityProfilesForTargetResponse, SecurityProfilesForTarget.ListSecurityProfilesForTargetError&gt;</code>, with `result.value` of type <code>[ListSecurityProfilesForTargetResponse](src/models/list-security-profiles-for-target-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Streams

> Source: [Streams](src/resources/streams.ts)

<details>
<summary><code>createStream(request: Streams.CreateStreamRequest, options?: RequestOptions): ApiPromise&lt;CreateStreamResponse, Streams.CreateStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a stream for delivering one or more large files in chunks over MQTT. A stream transports data bytes in chunks or blocks packaged as MQTT messages from a source like S3. You can have one or more files associated with a stream.

Requires permission to access the CreateStream action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streams.createStream({
    streamId: "some example string",
    body: { files: [{}], roleArn: "some example string" },
  });
  // TODO: Handle 'response' of type CreateStreamResponse
} catch (err) {
  // TODO: Handle 'err' of type Streams.CreateStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streams
  .createStream({ streamId: "some example string", body: { files: [{}], roleArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateStreamResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>streamId</code> | <code>string</code> | The stream ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[StreamsRequest](src/models/streams-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streams.createStream(request)`

- **OnSuccess**: <code>[CreateStreamResponse](src/models/create-stream-response.ts)</code>
- **OnError**: throws <code>[Streams.CreateStreamError](src/resources/streams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streams.createStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateStreamResponse, Streams.CreateStreamError&gt;</code>, with `result.value` of type <code>[CreateStreamResponse](src/models/create-stream-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStream(request: Streams.DeleteStreamRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Streams.DeleteStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a stream.

Requires permission to access the DeleteStream action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streams.deleteStream({ streamId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Streams.DeleteStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streams.deleteStream({ streamId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>streamId</code> | <code>string</code> | The stream ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streams.deleteStream(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Streams.DeleteStreamError](src/resources/streams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streams.deleteStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Streams.DeleteStreamError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeStream(request: Streams.DescribeStreamRequest, options?: RequestOptions): ApiPromise&lt;DescribeStreamResponse, Streams.DescribeStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a stream.

Requires permission to access the DescribeStream action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streams.describeStream({ streamId: "some example string" });
  // TODO: Handle 'response' of type DescribeStreamResponse
} catch (err) {
  // TODO: Handle 'err' of type Streams.DescribeStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streams.describeStream({ streamId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeStreamResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>streamId</code> | <code>string</code> | The stream ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streams.describeStream(request)`

- **OnSuccess**: <code>[DescribeStreamResponse](src/models/describe-stream-response.ts)</code>
- **OnError**: throws <code>[Streams.DescribeStreamError](src/resources/streams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streams.describeStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeStreamResponse, Streams.DescribeStreamError&gt;</code>, with `result.value` of type <code>[DescribeStreamResponse](src/models/describe-stream-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStreams(request?: Streams.ListStreamsRequest, options?: RequestOptions): ApiPromise&lt;ListStreamsResponse, Streams.ListStreamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the streams in your Amazon Web Services account.

Requires permission to access the ListStreams action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streams.listStreams();
  // TODO: Handle 'response' of type ListStreamsResponse
} catch (err) {
  // TODO: Handle 'err' of type Streams.ListStreamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streams.listStreams().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStreamsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at a time. |
| <code>nextToken?</code> | <code>string</code> | A token used to get the next set of results. |
| <code>isAscendingOrder?</code> | <code>boolean</code> | Set to true to return the list of streams in ascending order. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streams.listStreams(request)`

- **OnSuccess**: <code>[ListStreamsResponse](src/models/list-streams-response.ts)</code>
- **OnError**: throws <code>[Streams.ListStreamsError](src/resources/streams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streams.listStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStreamsResponse, Streams.ListStreamsError&gt;</code>, with `result.value` of type <code>[ListStreamsResponse](src/models/list-streams-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateStream(request: Streams.UpdateStreamRequest, options?: RequestOptions): ApiPromise&lt;UpdateStreamResponse, Streams.UpdateStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing stream. The stream version will be incremented by one.

Requires permission to access the UpdateStream action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streams.updateStream({ streamId: "some example string", body: {} });
  // TODO: Handle 'response' of type UpdateStreamResponse
} catch (err) {
  // TODO: Handle 'err' of type Streams.UpdateStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streams.updateStream({ streamId: "some example string", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateStreamResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>streamId</code> | <code>string</code> | The stream ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[StreamsRequestUpdateStream](src/models/streams-request-update-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streams.updateStream(request)`

- **OnSuccess**: <code>[UpdateStreamResponse](src/models/update-stream-response.ts)</code>
- **OnError**: throws <code>[Streams.UpdateStreamError](src/resources/streams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streams.updateStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateStreamResponse, Streams.UpdateStreamError&gt;</code>, with `result.value` of type <code>[UpdateStreamResponse](src/models/update-stream-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags (metadata) you have assigned to the resource.

Requires permission to access the ListTagsForResource action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource. |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds to or modifies the tags of the given resource. Tags are metadata which can be used to manage a resource.

Requires permission to access the TagResource action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({
    body: { resourceArn: "some example string", tags: [{ key: "some example string" }] },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .tagResource({ body: { resourceArn: "some example string", tags: [{ key: "some example string" }] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TargetPolicies

> Source: [TargetPolicies](src/resources/target-policies.ts)

<details>
<summary><code>attachPolicy(request: TargetPolicies.AttachPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, TargetPolicies.AttachPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches the specified policy to the specified principal (certificate or other credential).

Requires permission to access the AttachPolicy action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.targetPolicies.attachPolicy({
    policyName: "some example string",
    body: { target: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type TargetPolicies.AttachPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetPolicies
  .attachPolicy({ policyName: "some example string", body: { target: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyName</code> | <code>string</code> | The name of the policy to attach. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[TargetPoliciesRequest](src/models/target-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetPolicies.attachPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TargetPolicies.AttachPolicyError](src/resources/target-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetPolicies.attachPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TargetPolicies.AttachPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachPolicy(request: TargetPolicies.DetachPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, TargetPolicies.DetachPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches a policy from the specified target.

Because of the distributed nature of Amazon Web Services, it can take up to five minutes after a policy is detached before it's ready to be deleted.

Requires permission to access the DetachPolicy action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.targetPolicies.detachPolicy({
    policyName: "some example string",
    body: { target: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type TargetPolicies.DetachPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetPolicies
  .detachPolicy({ policyName: "some example string", body: { target: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>policyName</code> | <code>string</code> | The policy to detach. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[TargetPoliciesRequestDetachPolicy](src/models/target-policies-request-detach-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetPolicies.detachPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TargetPolicies.DetachPolicyError](src/resources/target-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetPolicies.detachPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TargetPolicies.DetachPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TestAuthorization

> Source: [TestAuthorization](src/resources/test-authorization.ts)

<details>
<summary><code>testAuthorization(request: TestAuthorization.TestAuthorizationRequestParams, options?: RequestOptions): ApiPromise&lt;TestAuthorizationResponse, TestAuthorization.TestAuthorizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tests if a specified principal is authorized to perform an IoT action on a specified resource. Use this to test and debug the authorization behavior of devices that connect to the IoT device gateway.

Requires permission to access the TestAuthorization action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.testAuthorization.testAuthorization({
    body: { authInfos: [{ resources: ["some example string"] }] },
  });
  // TODO: Handle 'response' of type TestAuthorizationResponse
} catch (err) {
  // TODO: Handle 'err' of type TestAuthorization.TestAuthorizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.testAuthorization
  .testAuthorization({ body: { authInfos: [{ resources: ["some example string"] }] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TestAuthorizationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>clientId?</code> | <code>string</code> | The MQTT client ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[TestAuthorizationRequest](src/models/test-authorization-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.testAuthorization.testAuthorization(request)`

- **OnSuccess**: <code>[TestAuthorizationResponse](src/models/test-authorization-response.ts)</code>
- **OnError**: throws <code>[TestAuthorization.TestAuthorizationError](src/resources/test-authorization.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.testAuthorization.testAuthorization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TestAuthorizationResponse, TestAuthorization.TestAuthorizationError&gt;</code>, with `result.value` of type <code>[TestAuthorizationResponse](src/models/test-authorization-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ThingGroups

> Source: [ThingGroups](src/resources/thing-groups.ts)

<details>
<summary><code>addThingToThingGroup(request: ThingGroups.AddThingToThingGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ThingGroups.AddThingToThingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a thing to a thing group.

Requires permission to access the AddThingToThingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingGroups.addThingToThingGroup({ body: {} });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ThingGroups.AddThingToThingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingGroups.addThingToThingGroup({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ThingGroupsAddThingToThingGroupRequest](src/models/thing-groups-add-thing-to-thing-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingGroups.addThingToThingGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ThingGroups.AddThingToThingGroupError](src/resources/thing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingGroups.addThingToThingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ThingGroups.AddThingToThingGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createThingGroup(request: ThingGroups.CreateThingGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateThingGroupResponse, ThingGroups.CreateThingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a thing group.

This is a control plane operation. See Authorization for information about authorizing control plane actions.

Requires permission to access the CreateThingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingGroups.createThingGroup({
    thingGroupName: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type CreateThingGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type ThingGroups.CreateThingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingGroups
  .createThingGroup({ thingGroupName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateThingGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingGroupName</code> | <code>string</code> | The thing group name to create. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ThingGroupsRequest](src/models/thing-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingGroups.createThingGroup(request)`

- **OnSuccess**: <code>[CreateThingGroupResponse](src/models/create-thing-group-response.ts)</code>
- **OnError**: throws <code>[ThingGroups.CreateThingGroupError](src/resources/thing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingGroups.createThingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateThingGroupResponse, ThingGroups.CreateThingGroupError&gt;</code>, with `result.value` of type <code>[CreateThingGroupResponse](src/models/create-thing-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteThingGroup(request: ThingGroups.DeleteThingGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ThingGroups.DeleteThingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a thing group.

Requires permission to access the DeleteThingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingGroups.deleteThingGroup({ thingGroupName: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ThingGroups.DeleteThingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingGroups
  .deleteThingGroup({ thingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingGroupName</code> | <code>string</code> | The name of the thing group to delete. |
| <code>expectedVersion?</code> | <code>number</code> | The expected version of the thing group to delete. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingGroups.deleteThingGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ThingGroups.DeleteThingGroupError](src/resources/thing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingGroups.deleteThingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ThingGroups.DeleteThingGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeThingGroup(request: ThingGroups.DescribeThingGroupRequest, options?: RequestOptions): ApiPromise&lt;DescribeThingGroupResponse, ThingGroups.DescribeThingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describe a thing group.

Requires permission to access the DescribeThingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingGroups.describeThingGroup({ thingGroupName: "some example string" });
  // TODO: Handle 'response' of type DescribeThingGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type ThingGroups.DescribeThingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingGroups
  .describeThingGroup({ thingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeThingGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingGroupName</code> | <code>string</code> | The name of the thing group. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingGroups.describeThingGroup(request)`

- **OnSuccess**: <code>[DescribeThingGroupResponse](src/models/describe-thing-group-response.ts)</code>
- **OnError**: throws <code>[ThingGroups.DescribeThingGroupError](src/resources/thing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingGroups.describeThingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeThingGroupResponse, ThingGroups.DescribeThingGroupError&gt;</code>, with `result.value` of type <code>[DescribeThingGroupResponse](src/models/describe-thing-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThingGroups(request?: ThingGroups.ListThingGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListThingGroupsResponse, ThingGroups.ListThingGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the thing groups in your account.

Requires permission to access the ListThingGroups action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingGroups.listThingGroups();
  // TODO: Handle 'response' of type ListThingGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type ThingGroups.ListThingGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingGroups.listThingGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListThingGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>parentGroup?</code> | <code>string</code> | A filter that limits the results to those with the specified parent group. |
| <code>namePrefixFilter?</code> | <code>string</code> | A filter that limits the results to those with the specified name prefix. |
| <code>recursive?</code> | <code>boolean</code> | If true, return child groups as well. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingGroups.listThingGroups(request)`

- **OnSuccess**: <code>[ListThingGroupsResponse](src/models/list-thing-groups-response.ts)</code>
- **OnError**: throws <code>[ThingGroups.ListThingGroupsError](src/resources/thing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingGroups.listThingGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListThingGroupsResponse, ThingGroups.ListThingGroupsError&gt;</code>, with `result.value` of type <code>[ListThingGroupsResponse](src/models/list-thing-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThingsInThingGroup(request: ThingGroups.ListThingsInThingGroupRequest, options?: RequestOptions): ApiPromise&lt;ListThingsInThingGroupResponse, ThingGroups.ListThingsInThingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the things in the specified group.

Requires permission to access the ListThingsInThingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingGroups.listThingsInThingGroup({ thingGroupName: "some example string" });
  // TODO: Handle 'response' of type ListThingsInThingGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type ThingGroups.ListThingsInThingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingGroups
  .listThingsInThingGroup({ thingGroupName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListThingsInThingGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingGroupName</code> | <code>string</code> | The thing group name. |
| <code>recursive?</code> | <code>boolean</code> | When true, list things in this thing group and in all child groups as well. |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingGroups.listThingsInThingGroup(request)`

- **OnSuccess**: <code>[ListThingsInThingGroupResponse](src/models/list-things-in-thing-group-response.ts)</code>
- **OnError**: throws <code>[ThingGroups.ListThingsInThingGroupError](src/resources/thing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingGroups.listThingsInThingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListThingsInThingGroupResponse, ThingGroups.ListThingsInThingGroupError&gt;</code>, with `result.value` of type <code>[ListThingsInThingGroupResponse](src/models/list-things-in-thing-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeThingFromThingGroup(request: ThingGroups.RemoveThingFromThingGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ThingGroups.RemoveThingFromThingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove the specified thing from the specified group.

You must specify either a thingGroupArn or a thingGroupName to identify the thing group and either a thingArn or a thingName to identify the thing to remove from the thing group.

Requires permission to access the RemoveThingFromThingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingGroups.removeThingFromThingGroup({ body: {} });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ThingGroups.RemoveThingFromThingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingGroups.removeThingFromThingGroup({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ThingGroupsRemoveThingFromThingGroupRequest](src/models/thing-groups-remove-thing-from-thing-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingGroups.removeThingFromThingGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ThingGroups.RemoveThingFromThingGroupError](src/resources/thing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingGroups.removeThingFromThingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ThingGroups.RemoveThingFromThingGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateThingGroup(request: ThingGroups.UpdateThingGroupRequest, options?: RequestOptions): ApiPromise&lt;UpdateThingGroupResponse, ThingGroups.UpdateThingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a thing group.

Requires permission to access the UpdateThingGroup action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingGroups.updateThingGroup({
    thingGroupName: "some example string",
    body: { thingGroupProperties: {} },
  });
  // TODO: Handle 'response' of type UpdateThingGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type ThingGroups.UpdateThingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingGroups
  .updateThingGroup({ thingGroupName: "some example string", body: { thingGroupProperties: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateThingGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingGroupName</code> | <code>string</code> | The thing group to update. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ThingGroupsRequestUpdateThingGroup](src/models/thing-groups-request-update-thing-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingGroups.updateThingGroup(request)`

- **OnSuccess**: <code>[UpdateThingGroupResponse](src/models/update-thing-group-response.ts)</code>
- **OnError**: throws <code>[ThingGroups.UpdateThingGroupError](src/resources/thing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingGroups.updateThingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateThingGroupResponse, ThingGroups.UpdateThingGroupError&gt;</code>, with `result.value` of type <code>[UpdateThingGroupResponse](src/models/update-thing-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateThingGroupsForThing(request: ThingGroups.UpdateThingGroupsForThingRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ThingGroups.UpdateThingGroupsForThingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the groups to which the thing belongs.

Requires permission to access the UpdateThingGroupsForThing action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingGroups.updateThingGroupsForThing({ body: {} });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ThingGroups.UpdateThingGroupsForThingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingGroups.updateThingGroupsForThing({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ThingGroupsUpdateThingGroupsForThingRequest](src/models/thing-groups-update-thing-groups-for-thing-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingGroups.updateThingGroupsForThing(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ThingGroups.UpdateThingGroupsForThingError](src/resources/thing-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingGroups.updateThingGroupsForThing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ThingGroups.UpdateThingGroupsForThingError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ThingRegistrationTasks

> Source: [ThingRegistrationTasks](src/resources/thing-registration-tasks.ts)

<details>
<summary><code>describeThingRegistrationTask(request: ThingRegistrationTasks.DescribeThingRegistrationTaskRequest, options?: RequestOptions): ApiPromise&lt;DescribeThingRegistrationTaskResponse, ThingRegistrationTasks.DescribeThingRegistrationTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a bulk thing provisioning task.

Requires permission to access the DescribeThingRegistrationTask action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingRegistrationTasks.describeThingRegistrationTask({
    taskId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeThingRegistrationTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type ThingRegistrationTasks.DescribeThingRegistrationTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingRegistrationTasks
  .describeThingRegistrationTask({ taskId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeThingRegistrationTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | The task ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingRegistrationTasks.describeThingRegistrationTask(request)`

- **OnSuccess**: <code>[DescribeThingRegistrationTaskResponse](src/models/describe-thing-registration-task-response.ts)</code>
- **OnError**: throws <code>[ThingRegistrationTasks.DescribeThingRegistrationTaskError](src/resources/thing-registration-tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingRegistrationTasks.describeThingRegistrationTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeThingRegistrationTaskResponse, ThingRegistrationTasks.DescribeThingRegistrationTaskError&gt;</code>, with `result.value` of type <code>[DescribeThingRegistrationTaskResponse](src/models/describe-thing-registration-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThingRegistrationTaskReports(request: ThingRegistrationTasks.ListThingRegistrationTaskReportsRequest, options?: RequestOptions): ApiPromise&lt;ListThingRegistrationTaskReportsResponse, ThingRegistrationTasks.ListThingRegistrationTaskReportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Information about the thing registration tasks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingRegistrationTasks.listThingRegistrationTaskReports({
    taskId: "some example string",
    reportType: ReportType.Errors,
  });
  // TODO: Handle 'response' of type ListThingRegistrationTaskReportsResponse
} catch (err) {
  // TODO: Handle 'err' of type ThingRegistrationTasks.ListThingRegistrationTaskReportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingRegistrationTasks
  .listThingRegistrationTaskReports({ taskId: "some example string", reportType: ReportType.Errors })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListThingRegistrationTaskReportsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | The id of the task. |
| <code>reportType</code> | <code>[ReportType](src/models/report-type.ts)</code> | The type of task report. |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return per request. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingRegistrationTasks.listThingRegistrationTaskReports(request)`

- **OnSuccess**: <code>[ListThingRegistrationTaskReportsResponse](src/models/list-thing-registration-task-reports-response.ts)</code>
- **OnError**: throws <code>[ThingRegistrationTasks.ListThingRegistrationTaskReportsError](src/resources/thing-registration-tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingRegistrationTasks.listThingRegistrationTaskReports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListThingRegistrationTaskReportsResponse, ThingRegistrationTasks.ListThingRegistrationTaskReportsError&gt;</code>, with `result.value` of type <code>[ListThingRegistrationTaskReportsResponse](src/models/list-thing-registration-task-reports-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThingRegistrationTasks(request?: ThingRegistrationTasks.ListThingRegistrationTasksRequest, options?: RequestOptions): ApiPromise&lt;ListThingRegistrationTasksResponse, ThingRegistrationTasks.ListThingRegistrationTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List bulk thing provisioning tasks.

Requires permission to access the ListThingRegistrationTasks action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingRegistrationTasks.listThingRegistrationTasks();
  // TODO: Handle 'response' of type ListThingRegistrationTasksResponse
} catch (err) {
  // TODO: Handle 'err' of type ThingRegistrationTasks.ListThingRegistrationTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingRegistrationTasks.listThingRegistrationTasks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListThingRegistrationTasksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>status?</code> | <code>[StatusAwsIoTThingRegistrationTasksApi](src/models/status-aws-io-tthing-registration-tasks-api.ts)</code> | The status of the bulk thing provisioning task. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingRegistrationTasks.listThingRegistrationTasks(request)`

- **OnSuccess**: <code>[ListThingRegistrationTasksResponse](src/models/list-thing-registration-tasks-response.ts)</code>
- **OnError**: throws <code>[ThingRegistrationTasks.ListThingRegistrationTasksError](src/resources/thing-registration-tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingRegistrationTasks.listThingRegistrationTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListThingRegistrationTasksResponse, ThingRegistrationTasks.ListThingRegistrationTasksError&gt;</code>, with `result.value` of type <code>[ListThingRegistrationTasksResponse](src/models/list-thing-registration-tasks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startThingRegistrationTask(request: ThingRegistrationTasks.StartThingRegistrationTaskRequest, options?: RequestOptions): ApiPromise&lt;StartThingRegistrationTaskResponse, ThingRegistrationTasks.StartThingRegistrationTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a bulk thing provisioning task.

Requires permission to access the StartThingRegistrationTask action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingRegistrationTasks.startThingRegistrationTask({
    body: {
      templateBody: "some example string",
      inputFileBucket: "some example string",
      inputFileKey: "some example string",
      roleArn: "some example string",
    },
  });
  // TODO: Handle 'response' of type StartThingRegistrationTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type ThingRegistrationTasks.StartThingRegistrationTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingRegistrationTasks
  .startThingRegistrationTask({
    body: {
      templateBody: "some example string",
      inputFileBucket: "some example string",
      inputFileKey: "some example string",
      roleArn: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartThingRegistrationTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ThingRegistrationTasksRequest](src/models/thing-registration-tasks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingRegistrationTasks.startThingRegistrationTask(request)`

- **OnSuccess**: <code>[StartThingRegistrationTaskResponse](src/models/start-thing-registration-task-response.ts)</code>
- **OnError**: throws <code>[ThingRegistrationTasks.StartThingRegistrationTaskError](src/resources/thing-registration-tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingRegistrationTasks.startThingRegistrationTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartThingRegistrationTaskResponse, ThingRegistrationTasks.StartThingRegistrationTaskError&gt;</code>, with `result.value` of type <code>[StartThingRegistrationTaskResponse](src/models/start-thing-registration-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopThingRegistrationTask(request: ThingRegistrationTasks.StopThingRegistrationTaskRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ThingRegistrationTasks.StopThingRegistrationTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a bulk thing provisioning task.

Requires permission to access the StopThingRegistrationTask action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingRegistrationTasks.stopThingRegistrationTask({
    taskId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ThingRegistrationTasks.StopThingRegistrationTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingRegistrationTasks
  .stopThingRegistrationTask({ taskId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | The bulk thing provisioning task ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingRegistrationTasks.stopThingRegistrationTask(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ThingRegistrationTasks.StopThingRegistrationTaskError](src/resources/thing-registration-tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingRegistrationTasks.stopThingRegistrationTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ThingRegistrationTasks.StopThingRegistrationTaskError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ThingTypes

> Source: [ThingTypes](src/resources/thing-types.ts)

<details>
<summary><code>createThingType(request: ThingTypes.CreateThingTypeRequest, options?: RequestOptions): ApiPromise&lt;CreateThingTypeResponse, ThingTypes.CreateThingTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new thing type.

Requires permission to access the CreateThingType action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingTypes.createThingType({
    thingTypeName: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type CreateThingTypeResponse
} catch (err) {
  // TODO: Handle 'err' of type ThingTypes.CreateThingTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingTypes
  .createThingType({ thingTypeName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateThingTypeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingTypeName</code> | <code>string</code> | The name of the thing type. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ThingTypesRequest](src/models/thing-types-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingTypes.createThingType(request)`

- **OnSuccess**: <code>[CreateThingTypeResponse](src/models/create-thing-type-response.ts)</code>
- **OnError**: throws <code>[ThingTypes.CreateThingTypeError](src/resources/thing-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingTypes.createThingType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateThingTypeResponse, ThingTypes.CreateThingTypeError&gt;</code>, with `result.value` of type <code>[CreateThingTypeResponse](src/models/create-thing-type-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteThingType(request: ThingTypes.DeleteThingTypeRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ThingTypes.DeleteThingTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified thing type. You cannot delete a thing type if it has things associated with it. To delete a thing type, first mark it as deprecated by calling DeprecateThingType, then remove any associated things by calling UpdateThing to change the thing type on any associated thing, and finally use DeleteThingType to delete the thing type.

Requires permission to access the DeleteThingType action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingTypes.deleteThingType({ thingTypeName: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ThingTypes.DeleteThingTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingTypes
  .deleteThingType({ thingTypeName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingTypeName</code> | <code>string</code> | The name of the thing type. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingTypes.deleteThingType(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ThingTypes.DeleteThingTypeError](src/resources/thing-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingTypes.deleteThingType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ThingTypes.DeleteThingTypeError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deprecateThingType(request: ThingTypes.DeprecateThingTypeRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ThingTypes.DeprecateThingTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deprecates a thing type. You can not associate new things with deprecated thing type.

Requires permission to access the DeprecateThingType action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingTypes.deprecateThingType({
    thingTypeName: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ThingTypes.DeprecateThingTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingTypes
  .deprecateThingType({ thingTypeName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingTypeName</code> | <code>string</code> | The name of the thing type to deprecate. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ThingTypesDeprecateRequest](src/models/thing-types-deprecate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingTypes.deprecateThingType(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ThingTypes.DeprecateThingTypeError](src/resources/thing-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingTypes.deprecateThingType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ThingTypes.DeprecateThingTypeError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeThingType(request: ThingTypes.DescribeThingTypeRequest, options?: RequestOptions): ApiPromise&lt;DescribeThingTypeResponse, ThingTypes.DescribeThingTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified thing type.

Requires permission to access the DescribeThingType action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingTypes.describeThingType({ thingTypeName: "some example string" });
  // TODO: Handle 'response' of type DescribeThingTypeResponse
} catch (err) {
  // TODO: Handle 'err' of type ThingTypes.DescribeThingTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingTypes
  .describeThingType({ thingTypeName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeThingTypeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingTypeName</code> | <code>string</code> | The name of the thing type. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingTypes.describeThingType(request)`

- **OnSuccess**: <code>[DescribeThingTypeResponse](src/models/describe-thing-type-response.ts)</code>
- **OnError**: throws <code>[ThingTypes.DescribeThingTypeError](src/resources/thing-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingTypes.describeThingType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeThingTypeResponse, ThingTypes.DescribeThingTypeError&gt;</code>, with `result.value` of type <code>[DescribeThingTypeResponse](src/models/describe-thing-type-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThingTypes(request?: ThingTypes.ListThingTypesRequest, options?: RequestOptions): ApiPromise&lt;ListThingTypesResponse, ThingTypes.ListThingTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the existing thing types.

Requires permission to access the ListThingTypes action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.thingTypes.listThingTypes();
  // TODO: Handle 'response' of type ListThingTypesResponse
} catch (err) {
  // TODO: Handle 'err' of type ThingTypes.ListThingTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.thingTypes.listThingTypes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListThingTypesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in this operation. |
| <code>thingTypeName?</code> | <code>string</code> | The name of the thing type. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.thingTypes.listThingTypes(request)`

- **OnSuccess**: <code>[ListThingTypesResponse](src/models/list-thing-types-response.ts)</code>
- **OnError**: throws <code>[ThingTypes.ListThingTypesError](src/resources/thing-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.thingTypes.listThingTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListThingTypesResponse, ThingTypes.ListThingTypesError&gt;</code>, with `result.value` of type <code>[ListThingTypesResponse](src/models/list-thing-types-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Things

> Source: [Things](src/resources/things.ts)

<details>
<summary><code>attachThingPrincipal(request: Things.AttachThingPrincipalRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Things.AttachThingPrincipalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches the specified principal to the specified thing. A principal can be X.509 certificates, Amazon Cognito identities or federated identities.

Requires permission to access the AttachThingPrincipal action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.things.attachThingPrincipal({
    thingName: "some example string",
    xAmznPrincipal: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Things.AttachThingPrincipalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things
  .attachThingPrincipal({ thingName: "some example string", xAmznPrincipal: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The name of the thing. |
| <code>xAmznPrincipal</code> | <code>string</code> | The principal, which can be a certificate ARN (as returned from the CreateCertificate operation) or an Amazon Cognito ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.attachThingPrincipal(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Things.AttachThingPrincipalError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.attachThingPrincipal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Things.AttachThingPrincipalError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelJobExecution(request: Things.CancelJobExecutionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Things.CancelJobExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the execution of a job for a given thing.

Requires permission to access the CancelJobExecution action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.things.cancelJobExecution({
    jobId: "some example string",
    thingName: "some example string",
    body: {},
  });
} catch (err) {
  // TODO: Handle 'err' of type Things.CancelJobExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things
  .cancelJobExecution({ jobId: "some example string", thingName: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The ID of the job to be canceled. |
| <code>thingName</code> | <code>string</code> | The name of the thing whose execution of the job will be canceled. |
| <code>force?</code> | <code>boolean</code> | <p>(Optional) If <code>true</code> the job execution will be canceled if it has status IN_PROGRESS or QUEUED, otherwise the job execution will be canceled only if it has status QUEUED. If you attempt to cancel a job execution that is IN_PROGRESS, and you do not set <code>force</code> to <code>true</code>, then an <code>InvalidStateTransitionException</code> will be thrown. The default is <code>false</code>.</p> <p>Canceling a job execution which is "IN_PROGRESS", will cause the device to be unable to update the job execution status. Use caution and ensure that the device is able to recover to a valid state.</p> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ThingsJobsCancelRequest](src/models/things-jobs-cancel-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.cancelJobExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Things.CancelJobExecutionError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.cancelJobExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Things.CancelJobExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createThing(request: Things.CreateThingRequest, options?: RequestOptions): ApiPromise&lt;CreateThingResponse, Things.CreateThingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a thing record in the registry. If this call is made multiple times using the same thing name and configuration, the call will succeed. If this call is made with the same thing name but different configuration a ResourceAlreadyExistsException is thrown.

This is a control plane operation. See Authorization for information about authorizing control plane actions.

Requires permission to access the CreateThing action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.things.createThing({ thingName: "some example string", body: {} });
  // TODO: Handle 'response' of type CreateThingResponse
} catch (err) {
  // TODO: Handle 'err' of type Things.CreateThingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things.createThing({ thingName: "some example string", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateThingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | <p>The name of the thing to create.</p> <p>You can't change a thing's name after you create it. To change a thing's name, you must create a new thing, give it the new name, and then delete the old thing.</p> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ThingsRequest](src/models/things-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.createThing(request)`

- **OnSuccess**: <code>[CreateThingResponse](src/models/create-thing-response.ts)</code>
- **OnError**: throws <code>[Things.CreateThingError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.createThing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateThingResponse, Things.CreateThingError&gt;</code>, with `result.value` of type <code>[CreateThingResponse](src/models/create-thing-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteJobExecution(request: Things.DeleteJobExecutionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Things.DeleteJobExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a job execution.

Requires permission to access the DeleteJobExecution action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.things.deleteJobExecution({
    jobId: "some example string",
    thingName: "some example string",
    executionNumber: 1,
  });
} catch (err) {
  // TODO: Handle 'err' of type Things.DeleteJobExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things
  .deleteJobExecution({ jobId: "some example string", thingName: "some example string", executionNumber: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The ID of the job whose execution on a particular device will be deleted. |
| <code>thingName</code> | <code>string</code> | The name of the thing whose job execution will be deleted. |
| <code>executionNumber</code> | <code>number</code> | <p>The ID of the job execution to be deleted. The <code>executionNumber</code> refers to the execution of a particular job on a particular device.</p> <p>Note that once a job execution is deleted, the <code>executionNumber</code> may be reused by IoT, so be sure you get and use the correct value here.</p> |
| <code>force?</code> | <code>boolean</code> | <p>(Optional) When true, you can delete a job execution which is "IN_PROGRESS". Otherwise, you can only delete a job execution which is in a terminal state ("SUCCEEDED", "FAILED", "REJECTED", "REMOVED" or "CANCELED") or an exception will occur. The default is false.</p> <note> <p>Deleting a job execution which is "IN_PROGRESS", will cause the device to be unable to access job information or update the job execution status. Use caution and ensure that the device is able to recover to a valid state.</p> </note> |
| <code>namespaceId?</code> | <code>string</code> | <p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.deleteJobExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Things.DeleteJobExecutionError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.deleteJobExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Things.DeleteJobExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteThing(request: Things.DeleteThingRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Things.DeleteThingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified thing. Returns successfully with no error if the deletion is successful or you specify a thing that doesn't exist.

Requires permission to access the DeleteThing action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.things.deleteThing({ thingName: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Things.DeleteThingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things.deleteThing({ thingName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The name of the thing to delete. |
| <code>expectedVersion?</code> | <code>number</code> | The expected version of the thing record in the registry. If the version of the record in the registry does not match the expected version specified in the request, the <code>DeleteThing</code> request is rejected with a <code>VersionConflictException</code>. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.deleteThing(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Things.DeleteThingError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.deleteThing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Things.DeleteThingError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeJobExecution(request: Things.DescribeJobExecutionRequest, options?: RequestOptions): ApiPromise&lt;DescribeJobExecutionResponse, Things.DescribeJobExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a job execution.

Requires permission to access the DescribeJobExecution action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.things.describeJobExecution({
    jobId: "some example string",
    thingName: "some example string",
  });
  // TODO: Handle 'response' of type DescribeJobExecutionResponse
} catch (err) {
  // TODO: Handle 'err' of type Things.DescribeJobExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things
  .describeJobExecution({ jobId: "some example string", thingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeJobExecutionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The unique identifier you assigned to this job when it was created. |
| <code>thingName</code> | <code>string</code> | The name of the thing on which the job execution is running. |
| <code>executionNumber?</code> | <code>number</code> | A string (consisting of the digits "0" through "9" which is used to specify a particular job execution on a particular device. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.describeJobExecution(request)`

- **OnSuccess**: <code>[DescribeJobExecutionResponse](src/models/describe-job-execution-response.ts)</code>
- **OnError**: throws <code>[Things.DescribeJobExecutionError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.describeJobExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeJobExecutionResponse, Things.DescribeJobExecutionError&gt;</code>, with `result.value` of type <code>[DescribeJobExecutionResponse](src/models/describe-job-execution-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeThing(request: Things.DescribeThingRequest, options?: RequestOptions): ApiPromise&lt;DescribeThingResponse, Things.DescribeThingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified thing.

Requires permission to access the DescribeThing action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.things.describeThing({ thingName: "some example string" });
  // TODO: Handle 'response' of type DescribeThingResponse
} catch (err) {
  // TODO: Handle 'err' of type Things.DescribeThingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things.describeThing({ thingName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeThingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The name of the thing. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.describeThing(request)`

- **OnSuccess**: <code>[DescribeThingResponse](src/models/describe-thing-response.ts)</code>
- **OnError**: throws <code>[Things.DescribeThingError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.describeThing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeThingResponse, Things.DescribeThingError&gt;</code>, with `result.value` of type <code>[DescribeThingResponse](src/models/describe-thing-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachThingPrincipal(request: Things.DetachThingPrincipalRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Things.DetachThingPrincipalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches the specified principal from the specified thing. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.

This call is asynchronous. It might take several seconds for the detachment to propagate.

Requires permission to access the DetachThingPrincipal action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.things.detachThingPrincipal({
    thingName: "some example string",
    xAmznPrincipal: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Things.DetachThingPrincipalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things
  .detachThingPrincipal({ thingName: "some example string", xAmznPrincipal: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The name of the thing. |
| <code>xAmznPrincipal</code> | <code>string</code> | If the principal is a certificate, this value must be ARN of the certificate. If the principal is an Amazon Cognito identity, this value must be the ID of the Amazon Cognito identity. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.detachThingPrincipal(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Things.DetachThingPrincipalError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.detachThingPrincipal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Things.DetachThingPrincipalError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobExecutionsForThing(request: Things.ListJobExecutionsForThingRequest, options?: RequestOptions): ApiPromise&lt;ListJobExecutionsForThingResponse, Things.ListJobExecutionsForThingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the job executions for the specified thing.

Requires permission to access the ListJobExecutionsForThing action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.things.listJobExecutionsForThing({ thingName: "some example string" });
  // TODO: Handle 'response' of type ListJobExecutionsForThingResponse
} catch (err) {
  // TODO: Handle 'err' of type Things.ListJobExecutionsForThingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things
  .listJobExecutionsForThing({ thingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobExecutionsForThingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The thing name. |
| <code>status?</code> | <code>[JobExecutionStatus](src/models/job-execution-status.ts)</code> | An optional filter that lets you search for jobs that have the specified status. |
| <code>namespaceId?</code> | <code>string</code> | <p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note> |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token to retrieve the next set of results. |
| <code>jobId?</code> | <code>string</code> | The unique identifier you assigned to this job when it was created. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.listJobExecutionsForThing(request)`

- **OnSuccess**: <code>[ListJobExecutionsForThingResponse](src/models/list-job-executions-for-thing-response.ts)</code>
- **OnError**: throws <code>[Things.ListJobExecutionsForThingError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.listJobExecutionsForThing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobExecutionsForThingResponse, Things.ListJobExecutionsForThingError&gt;</code>, with `result.value` of type <code>[ListJobExecutionsForThingResponse](src/models/list-job-executions-for-thing-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThingGroupsForThing(request: Things.ListThingGroupsForThingRequest, options?: RequestOptions): ApiPromise&lt;ListThingGroupsForThingResponse, Things.ListThingGroupsForThingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the thing groups to which the specified thing belongs.

Requires permission to access the ListThingGroupsForThing action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.things.listThingGroupsForThing({ thingName: "some example string" });
  // TODO: Handle 'response' of type ListThingGroupsForThingResponse
} catch (err) {
  // TODO: Handle 'err' of type Things.ListThingGroupsForThingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things
  .listThingGroupsForThing({ thingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListThingGroupsForThingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The thing name. |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.listThingGroupsForThing(request)`

- **OnSuccess**: <code>[ListThingGroupsForThingResponse](src/models/list-thing-groups-for-thing-response.ts)</code>
- **OnError**: throws <code>[Things.ListThingGroupsForThingError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.listThingGroupsForThing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListThingGroupsForThingResponse, Things.ListThingGroupsForThingError&gt;</code>, with `result.value` of type <code>[ListThingGroupsForThingResponse](src/models/list-thing-groups-for-thing-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThingPrincipals(request: Things.ListThingPrincipalsRequest, options?: RequestOptions): ApiPromise&lt;ListThingPrincipalsResponse, Things.ListThingPrincipalsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the principals associated with the specified thing. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.

Requires permission to access the ListThingPrincipals action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.things.listThingPrincipals({ thingName: "some example string" });
  // TODO: Handle 'response' of type ListThingPrincipalsResponse
} catch (err) {
  // TODO: Handle 'err' of type Things.ListThingPrincipalsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things.listThingPrincipals({ thingName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListThingPrincipalsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The name of the thing. |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in this operation. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.listThingPrincipals(request)`

- **OnSuccess**: <code>[ListThingPrincipalsResponse](src/models/list-thing-principals-response.ts)</code>
- **OnError**: throws <code>[Things.ListThingPrincipalsError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.listThingPrincipals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListThingPrincipalsResponse, Things.ListThingPrincipalsError&gt;</code>, with `result.value` of type <code>[ListThingPrincipalsResponse](src/models/list-thing-principals-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThings(request?: Things.ListThingsRequest, options?: RequestOptions): ApiPromise&lt;ListThingsResponse, Things.ListThingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your things. Use the attributeName and attributeValue parameters to filter your things. For example, calling ListThings with attributeName=Color and attributeValue=Red retrieves all things in the registry that contain an attribute Color with the value Red. For more information, see List Things from the Amazon Web Services IoT Core Developer Guide.

Requires permission to access the ListThings action.

You will not be charged for calling this API if an Access denied error is returned. You will also not be charged if no attributes or pagination token was provided in request and no pagination token and no results were returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.things.listThings();
  // TODO: Handle 'response' of type ListThingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Things.ListThingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things.listThings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListThingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in this operation. |
| <code>attributeName?</code> | <code>string</code> | The attribute name used to search for things. |
| <code>attributeValue?</code> | <code>string</code> | The attribute value used to search for things. |
| <code>thingTypeName?</code> | <code>string</code> | The name of the thing type used to search for things. |
| <code>usePrefixAttributeValue?</code> | <code>boolean</code> | <p>When <code>true</code>, the action returns the thing resources with attribute values that start with the <code>attributeValue</code> provided.</p> <p>When <code>false</code>, or not present, the action returns only the thing resources with attribute values that match the entire <code>attributeValue</code> provided. </p> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.listThings(request)`

- **OnSuccess**: <code>[ListThingsResponse](src/models/list-things-response.ts)</code>
- **OnError**: throws <code>[Things.ListThingsError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.listThings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListThingsResponse, Things.ListThingsError&gt;</code>, with `result.value` of type <code>[ListThingsResponse](src/models/list-things-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerThing(request: Things.RegisterThingRequest, options?: RequestOptions): ApiPromise&lt;RegisterThingResponse, Things.RegisterThingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provisions a thing in the device registry. RegisterThing calls other IoT control plane APIs. These calls might exceed your account level IoT Throttling Limits and cause throttle errors. Please contact Amazon Web Services Customer Support to raise your throttling limits if necessary.

Requires permission to access the RegisterThing action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.things.registerThing({ body: { templateBody: "some example string" } });
  // TODO: Handle 'response' of type RegisterThingResponse
} catch (err) {
  // TODO: Handle 'err' of type Things.RegisterThingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things
  .registerThing({ body: { templateBody: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterThingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ThingsRequestRegisterThing](src/models/things-request-register-thing.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.registerThing(request)`

- **OnSuccess**: <code>[RegisterThingResponse](src/models/register-thing-response.ts)</code>
- **OnError**: throws <code>[Things.RegisterThingError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.registerThing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterThingResponse, Things.RegisterThingError&gt;</code>, with `result.value` of type <code>[RegisterThingResponse](src/models/register-thing-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateThing(request: Things.UpdateThingRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Things.UpdateThingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the data for a thing.

Requires permission to access the UpdateThing action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.things.updateThing({ thingName: "some example string", body: {} });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Things.UpdateThingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.things.updateThing({ thingName: "some example string", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | <p>The name of the thing to update.</p> <p>You can't change a thing's name. To change a thing's name, you must create a new thing, give it the new name, and then delete the old thing.</p> |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ThingsRequestUpdateThing](src/models/things-request-update-thing.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.things.updateThing(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Things.UpdateThingError](src/resources/things.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.things.updateThing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Things.UpdateThingError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TransferCertificate

> Source: [TransferCertificate](src/resources/transfer-certificate.ts)

<details>
<summary><code>transferCertificate(request: TransferCertificate.TransferCertificateRequest, options?: RequestOptions): ApiPromise&lt;TransferCertificateResponse, TransferCertificate.TransferCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Transfers the specified certificate to the specified Amazon Web Services account.

Requires permission to access the TransferCertificate action.

You can cancel the transfer until it is acknowledged by the recipient.

No notification is sent to the transfer destination's account. It is up to the caller to notify the transfer target.

The certificate being transferred must not be in the ACTIVE state. You can use the UpdateCertificate action to deactivate it.

The certificate must not have any policies attached to it. You can use the DetachPolicy action to detach them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.transferCertificate.transferCertificate({
    certificateId: "some example string",
    targetAwsAccount: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type TransferCertificateResponse
} catch (err) {
  // TODO: Handle 'err' of type TransferCertificate.TransferCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transferCertificate
  .transferCertificate({
    certificateId: "some example string",
    targetAwsAccount: "some example string",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TransferCertificateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>certificateId</code> | <code>string</code> | The ID of the certificate. (The last part of the certificate ARN contains the certificate ID.) |
| <code>targetAwsAccount</code> | <code>string</code> | The Amazon Web Services account. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[TransferCertificateTargetAwsAccountRequest](src/models/transfer-certificate-target-aws-account-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transferCertificate.transferCertificate(request)`

- **OnSuccess**: <code>[TransferCertificateResponse](src/models/transfer-certificate-response.ts)</code>
- **OnError**: throws <code>[TransferCertificate.TransferCertificateError](src/resources/transfer-certificate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transferCertificate.transferCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TransferCertificateResponse, TransferCertificate.TransferCertificateError&gt;</code>, with `result.value` of type <code>[TransferCertificateResponse](src/models/transfer-certificate-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Untag

> Source: [Untag](src/resources/untag.ts)

<details>
<summary><code>untagResource(request: Untag.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Untag.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the given tags (metadata) from the resource.

Requires permission to access the UntagResource action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.untag.untagResource({
    body: { resourceArn: "some example string", tagKeys: ["some example string"] },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Untag.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.untag
  .untagResource({ body: { resourceArn: "some example string", tagKeys: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[UntagRequest](src/models/untag-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.untag.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Untag.UntagResourceError](src/resources/untag.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.untag.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Untag.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## V2LoggingLevel

> Source: [V2LoggingLevel](src/resources/v2-logging-level.ts)

<details>
<summary><code>deleteV2LoggingLevel(request: V2LoggingLevel.DeleteV2LoggingLevelRequest, options?: RequestOptions): ApiPromise&lt;undefined, V2LoggingLevel.DeleteV2LoggingLevelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a logging level.

Requires permission to access the DeleteV2LoggingLevel action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.v2LoggingLevel.deleteV2LoggingLevel({
    targetType: LogTargetType.Default,
    targetName: "some example string",
  });
} catch (err) {
  // TODO: Handle 'err' of type V2LoggingLevel.DeleteV2LoggingLevelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.v2LoggingLevel
  .deleteV2LoggingLevel({ targetType: LogTargetType.Default, targetName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>targetType</code> | <code>[LogTargetType](src/models/log-target-type.ts)</code> | The type of resource for which you are configuring logging. Must be <code>THING_Group</code>. |
| <code>targetName</code> | <code>string</code> | The name of the resource for which you are configuring logging. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.v2LoggingLevel.deleteV2LoggingLevel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[V2LoggingLevel.DeleteV2LoggingLevelError](src/resources/v2-logging-level.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.v2LoggingLevel.deleteV2LoggingLevel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, V2LoggingLevel.DeleteV2LoggingLevelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listV2LoggingLevels(request?: V2LoggingLevel.ListV2LoggingLevelsRequest, options?: RequestOptions): ApiPromise&lt;ListV2LoggingLevelsResponse, V2LoggingLevel.ListV2LoggingLevelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists logging levels.

Requires permission to access the ListV2LoggingLevels action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.v2LoggingLevel.listV2LoggingLevels();
  // TODO: Handle 'response' of type ListV2LoggingLevelsResponse
} catch (err) {
  // TODO: Handle 'err' of type V2LoggingLevel.ListV2LoggingLevelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.v2LoggingLevel.listV2LoggingLevels().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListV2LoggingLevelsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>targetType?</code> | <code>[LogTargetType](src/models/log-target-type.ts)</code> | The type of resource for which you are configuring logging. Must be <code>THING_Group</code>. |
| <code>nextToken?</code> | <code>string</code> | To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.v2LoggingLevel.listV2LoggingLevels(request)`

- **OnSuccess**: <code>[ListV2LoggingLevelsResponse](src/models/list-v2-logging-levels-response.ts)</code>
- **OnError**: throws <code>[V2LoggingLevel.ListV2LoggingLevelsError](src/resources/v2-logging-level.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.v2LoggingLevel.listV2LoggingLevels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListV2LoggingLevelsResponse, V2LoggingLevel.ListV2LoggingLevelsError&gt;</code>, with `result.value` of type <code>[ListV2LoggingLevelsResponse](src/models/list-v2-logging-levels-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setV2LoggingLevel(request: V2LoggingLevel.SetV2LoggingLevelRequest, options?: RequestOptions): ApiPromise&lt;undefined, V2LoggingLevel.SetV2LoggingLevelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the logging level.

Requires permission to access the SetV2LoggingLevel action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.v2LoggingLevel.setV2LoggingLevel({
    body: { logTarget: {}, logLevel: LogLevelV2LoggingLevelRequest.Debug },
  });
} catch (err) {
  // TODO: Handle 'err' of type V2LoggingLevel.SetV2LoggingLevelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.v2LoggingLevel
  .setV2LoggingLevel({ body: { logTarget: {}, logLevel: LogLevelV2LoggingLevelRequest.Debug } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[V2LoggingLevelRequest](src/models/v2-logging-level-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.v2LoggingLevel.setV2LoggingLevel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[V2LoggingLevel.SetV2LoggingLevelError](src/resources/v2-logging-level.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.v2LoggingLevel.setV2LoggingLevel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, V2LoggingLevel.SetV2LoggingLevelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## V2LoggingOptions

> Source: [V2LoggingOptions](src/resources/v2-logging-options.ts)

<details>
<summary><code>getV2LoggingOptions(request?: V2LoggingOptions.GetV2LoggingOptionsRequest, options?: RequestOptions): ApiPromise&lt;GetV2LoggingOptionsResponse, V2LoggingOptions.GetV2LoggingOptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the fine grained logging options.

Requires permission to access the GetV2LoggingOptions action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.v2LoggingOptions.getV2LoggingOptions();
  // TODO: Handle 'response' of type GetV2LoggingOptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type V2LoggingOptions.GetV2LoggingOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.v2LoggingOptions.getV2LoggingOptions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetV2LoggingOptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.v2LoggingOptions.getV2LoggingOptions(request)`

- **OnSuccess**: <code>[GetV2LoggingOptionsResponse](src/models/get-v2-logging-options-response.ts)</code>
- **OnError**: throws <code>[V2LoggingOptions.GetV2LoggingOptionsError](src/resources/v2-logging-options.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.v2LoggingOptions.getV2LoggingOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetV2LoggingOptionsResponse, V2LoggingOptions.GetV2LoggingOptionsError&gt;</code>, with `result.value` of type <code>[GetV2LoggingOptionsResponse](src/models/get-v2-logging-options-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setV2LoggingOptions(request: V2LoggingOptions.SetV2LoggingOptionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, V2LoggingOptions.SetV2LoggingOptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the logging options for the V2 logging service.

Requires permission to access the SetV2LoggingOptions action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.v2LoggingOptions.setV2LoggingOptions({ body: {} });
} catch (err) {
  // TODO: Handle 'err' of type V2LoggingOptions.SetV2LoggingOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.v2LoggingOptions.setV2LoggingOptions({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[V2LoggingOptionsRequest](src/models/v2-logging-options-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.v2LoggingOptions.setV2LoggingOptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[V2LoggingOptions.SetV2LoggingOptionsError](src/resources/v2-logging-options.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.v2LoggingOptions.setV2LoggingOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, V2LoggingOptions.SetV2LoggingOptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ViolationEvents

> Source: [ViolationEvents](src/resources/violation-events.ts)

<details>
<summary><code>listViolationEvents(request: ViolationEvents.ListViolationEventsRequest, options?: RequestOptions): ApiPromise&lt;ListViolationEventsResponse, ViolationEvents.ListViolationEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Device Defender security profile violations discovered during the given time period. You can use filters to limit the results to those alerts issued for a particular security profile, behavior, or thing (device).

Requires permission to access the ListViolationEvents action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.violationEvents.listViolationEvents({
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  });
  // TODO: Handle 'response' of type ListViolationEventsResponse
} catch (err) {
  // TODO: Handle 'err' of type ViolationEvents.ListViolationEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.violationEvents
  .listViolationEvents({
    startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListViolationEventsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startTime</code> | <code>Date</code> (date-time) | The start time for the alerts to be listed. |
| <code>endTime</code> | <code>Date</code> (date-time) | The end time for the alerts to be listed. |
| <code>thingName?</code> | <code>string</code> | A filter to limit results to those alerts caused by the specified thing. |
| <code>securityProfileName?</code> | <code>string</code> | A filter to limit results to those alerts generated by the specified security profile. |
| <code>behaviorCriteriaType?</code> | <code>[BehaviorCriteriaType](src/models/behavior-criteria-type.ts)</code> | The criteria for a behavior. |
| <code>listSuppressedAlerts?</code> | <code>boolean</code> | A list of all suppressed alerts. |
| <code>verificationState?</code> | <code>[VerificationState](src/models/verification-state.ts)</code> | The verification state of the violation (detect alarm). |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return at one time. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.violationEvents.listViolationEvents(request)`

- **OnSuccess**: <code>[ListViolationEventsResponse](src/models/list-violation-events-response.ts)</code>
- **OnError**: throws <code>[ViolationEvents.ListViolationEventsError](src/resources/violation-events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.violationEvents.listViolationEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListViolationEventsResponse, ViolationEvents.ListViolationEventsError&gt;</code>, with `result.value` of type <code>[ListViolationEventsResponse](src/models/list-violation-events-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Violations

> Source: [Violations](src/resources/violations.ts)

<details>
<summary><code>putVerificationStateOnViolation(request: Violations.PutVerificationStateOnViolationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Violations.PutVerificationStateOnViolationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Set a verification state and provide a description of that verification state on a violation (detect alarm).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.violations.putVerificationStateOnViolation({
    violationId: "some example string",
    body: { verificationState: VerificationStateAwsIoTViolationsApi.FalsePositive },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Violations.PutVerificationStateOnViolationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.violations
  .putVerificationStateOnViolation({
    violationId: "some example string",
    body: { verificationState: VerificationStateAwsIoTViolationsApi.FalsePositive },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>violationId</code> | <code>string</code> | The violation ID. |
| <code>xAmzContentSha256?</code> | <code>string</code> | - |
| <code>xAmzDate?</code> | <code>string</code> | - |
| <code>xAmzAlgorithm?</code> | <code>string</code> | - |
| <code>xAmzCredential?</code> | <code>string</code> | - |
| <code>xAmzSecurityToken?</code> | <code>string</code> | - |
| <code>xAmzSignature?</code> | <code>string</code> | - |
| <code>xAmzSignedHeaders?</code> | <code>string</code> | - |
| <code>body</code> | <code>[ViolationsVerificationStateRequest](src/models/violations-verification-state-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.violations.putVerificationStateOnViolation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Violations.PutVerificationStateOnViolationError](src/resources/violations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.violations.putVerificationStateOnViolation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Violations.PutVerificationStateOnViolationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotDeviceDefenderError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

