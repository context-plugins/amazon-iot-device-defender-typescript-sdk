import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  preProvisioningHookProvisioningTemplatesRequestInternalSchema,
  preProvisioningHookProvisioningTemplatesRequestSchema,
  type PreProvisioningHookProvisioningTemplatesRequest,
} from "./pre-provisioning-hook-provisioning-templates-request.js";

export type ProvisioningTemplatesRequestUpdateProvisioningTemplate = {
  /** The description of the provisioning template. */
  description?: string;
  /** True to enable the provisioning template, otherwise false. */
  enabled?: boolean;
  /** The ID of the default provisioning template version. */
  defaultVersionId?: number;
  /**
   * The ARN of the role associated with the provisioning template. This IoT role grants permission
   * to provision a device.
   */
  provisioningRoleArn?: string;
  /** Structure that contains <code>payloadVersion</code> and <code>targetArn</code>. */
  preProvisioningHook?: PreProvisioningHookProvisioningTemplatesRequest;
  /** Removes pre-provisioning hook template. */
  removePreProvisioningHook?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const provisioningTemplatesRequestUpdateProvisioningTemplateProperties: s.Shape<ProvisioningTemplatesRequestUpdateProvisioningTemplate> =
  {
    description: s.optional(s.string()),
    enabled: s.optional(s.boolean()),
    defaultVersionId: s.optional(s.int()),
    provisioningRoleArn: s.optional(s.string()),
    preProvisioningHook: s.optional(
      s.lazy(() => preProvisioningHookProvisioningTemplatesRequestInternalSchema),
    ),
    removePreProvisioningHook: s.optional(s.boolean()),
  };

export const provisioningTemplatesRequestUpdateProvisioningTemplateInternalSchema: Schema<ProvisioningTemplatesRequestUpdateProvisioningTemplate> =
  s.object<ProvisioningTemplatesRequestUpdateProvisioningTemplate>(
    provisioningTemplatesRequestUpdateProvisioningTemplateProperties,
    { additionalProperties: s.json() },
  );

export const provisioningTemplatesRequestUpdateProvisioningTemplateSchema: Schema<ProvisioningTemplatesRequestUpdateProvisioningTemplate> =
  s.lazySchema(() =>
    s.object<ProvisioningTemplatesRequestUpdateProvisioningTemplate>(
      {
        ...provisioningTemplatesRequestUpdateProvisioningTemplateProperties,
        description: s.optional(s.string().check(s.minLength(0), s.maxLength(500), s.pattern("[^\\p{C}]*"))),
        provisioningRoleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
        preProvisioningHook: s.optional(s.lazy(() => preProvisioningHookProvisioningTemplatesRequestSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
