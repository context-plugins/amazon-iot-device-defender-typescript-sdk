import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateProvisioningTemplateVersionResponse = {
  templateArn?: string;
  templateName?: string;
  versionId?: number;
  isDefaultVersion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createProvisioningTemplateVersionResponseProperties: s.Shape<CreateProvisioningTemplateVersionResponse> =
  {
    templateArn: s.optional(s.string()),
    templateName: s.optional(s.string()),
    versionId: s.optional(s.int()),
    isDefaultVersion: s.optional(s.boolean()),
  };

export const createProvisioningTemplateVersionResponseInternalSchema: Schema<CreateProvisioningTemplateVersionResponse> =
  s.object<CreateProvisioningTemplateVersionResponse>(createProvisioningTemplateVersionResponseProperties, {
    additionalProperties: s.json(),
  });

export const createProvisioningTemplateVersionResponseSchema: Schema<CreateProvisioningTemplateVersionResponse> =
  s.lazySchema(() =>
    s.object<CreateProvisioningTemplateVersionResponse>(
      {
        ...createProvisioningTemplateVersionResponseProperties,
        templateName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
