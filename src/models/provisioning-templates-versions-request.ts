import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProvisioningTemplatesVersionsRequest = {
  /** The JSON formatted contents of the provisioning template. */
  templateBody: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const provisioningTemplatesVersionsRequestProperties: s.Shape<ProvisioningTemplatesVersionsRequest> = {
  templateBody: s.string(),
};

export const provisioningTemplatesVersionsRequestInternalSchema: Schema<ProvisioningTemplatesVersionsRequest> =
  s.object<ProvisioningTemplatesVersionsRequest>(provisioningTemplatesVersionsRequestProperties, {
    additionalProperties: s.json(),
  });

export const provisioningTemplatesVersionsRequestSchema: Schema<ProvisioningTemplatesVersionsRequest> =
  s.lazySchema(() =>
    s.object<ProvisioningTemplatesVersionsRequest>(
      {
        ...provisioningTemplatesVersionsRequestProperties,
        templateBody: s.string().check(s.minLength(0), s.maxLength(10240), s.pattern("[\\s\\S]*")),
      },
      { additionalProperties: s.json() },
    ),
  );
