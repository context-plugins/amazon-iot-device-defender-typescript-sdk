import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  preProvisioningHookInternalSchema,
  preProvisioningHookSchema,
  type PreProvisioningHook,
} from "./pre-provisioning-hook.js";
import {
  templateTypeVariantNshkjsSchema,
  type TemplateTypeVariantNshkjs,
} from "./template-type-variant-nshkjs.js";

export type DescribeProvisioningTemplateResponse = {
  templateArn?: string;
  templateName?: string;
  description?: string;
  creationDate?: Date;
  lastModifiedDate?: Date;
  defaultVersionId?: number;
  templateBody?: string;
  enabled?: boolean;
  provisioningRoleArn?: string;
  preProvisioningHook?: PreProvisioningHook;
  type?: TemplateTypeVariantNshkjs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeProvisioningTemplateResponseProperties: s.Shape<DescribeProvisioningTemplateResponse> = {
  templateArn: s.optional(s.string()),
  templateName: s.optional(s.string()),
  description: s.optional(s.string()),
  creationDate: s.optional(s.dateTime()),
  lastModifiedDate: s.optional(s.dateTime()),
  defaultVersionId: s.optional(s.int()),
  templateBody: s.optional(s.string()),
  enabled: s.optional(s.boolean()),
  provisioningRoleArn: s.optional(s.string()),
  preProvisioningHook: s.optional(s.lazy(() => preProvisioningHookInternalSchema)),
  type: s.optional(s.lazy(() => templateTypeVariantNshkjsSchema)),
};

export const describeProvisioningTemplateResponseInternalSchema: Schema<DescribeProvisioningTemplateResponse> =
  s.object<DescribeProvisioningTemplateResponse>(describeProvisioningTemplateResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeProvisioningTemplateResponseSchema: Schema<DescribeProvisioningTemplateResponse> =
  s.lazySchema(() =>
    s.object<DescribeProvisioningTemplateResponse>(
      {
        ...describeProvisioningTemplateResponseProperties,
        templateName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
        ),
        description: s.optional(s.string().check(s.minLength(0), s.maxLength(500), s.pattern("[^\\p{C}]*"))),
        templateBody: s.optional(
          s.string().check(s.minLength(0), s.maxLength(10240), s.pattern("[\\s\\S]*")),
        ),
        provisioningRoleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
        preProvisioningHook: s.optional(s.lazy(() => preProvisioningHookSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
