import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateProvisioningTemplateResponse = {
  templateArn?: string;
  templateName?: string;
  defaultVersionId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createProvisioningTemplateResponseProperties: s.Shape<CreateProvisioningTemplateResponse> = {
  templateArn: s.optional(s.string()),
  templateName: s.optional(s.string()),
  defaultVersionId: s.optional(s.int()),
};

export const createProvisioningTemplateResponseInternalSchema: Schema<CreateProvisioningTemplateResponse> =
  s.object<CreateProvisioningTemplateResponse>(createProvisioningTemplateResponseProperties, {
    additionalProperties: s.json(),
  });

export const createProvisioningTemplateResponseSchema: Schema<CreateProvisioningTemplateResponse> =
  s.lazySchema(() =>
    s.object<CreateProvisioningTemplateResponse>(
      {
        ...createProvisioningTemplateResponseProperties,
        templateName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
