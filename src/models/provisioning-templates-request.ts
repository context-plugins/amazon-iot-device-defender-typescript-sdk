import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  preProvisioningHookProvisioningTemplatesRequestInternalSchema,
  preProvisioningHookProvisioningTemplatesRequestSchema,
  type PreProvisioningHookProvisioningTemplatesRequest,
} from "./pre-provisioning-hook-provisioning-templates-request.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";
import { typeSchema, type Type } from "./type.js";

export type ProvisioningTemplatesRequest = {
  /** The name of the provisioning template. */
  templateName: string;
  /** The description of the provisioning template. */
  description?: string;
  /** The JSON formatted contents of the provisioning template. */
  templateBody: string;
  /** True to enable the provisioning template, otherwise false. */
  enabled?: boolean;
  /**
   * The role ARN for the role associated with the provisioning template. This IoT role grants
   * permission to provision a device.
   */
  provisioningRoleArn: string;
  /** Structure that contains <code>payloadVersion</code> and <code>targetArn</code>. */
  preProvisioningHook?: PreProvisioningHookProvisioningTemplatesRequest;
  /**
   * <p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI
   * Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI
   * command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For
   * the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>
   */
  tags?: Tag[];
  /**
   * The type you define in a provisioning template. You can create a template with only one type.
   * You can't change the template type after its creation. The default value is
   * <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a
   * href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning
   * template</a>.
   */
  type?: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const provisioningTemplatesRequestProperties: s.Shape<ProvisioningTemplatesRequest> = {
  templateName: s.string(),
  description: s.optional(s.string()),
  templateBody: s.string(),
  enabled: s.optional(s.boolean()),
  provisioningRoleArn: s.string(),
  preProvisioningHook: s.optional(
    s.lazy(() => preProvisioningHookProvisioningTemplatesRequestInternalSchema),
  ),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
  type: s.optional(s.lazy(() => typeSchema)),
};

export const provisioningTemplatesRequestInternalSchema: Schema<ProvisioningTemplatesRequest> =
  s.object<ProvisioningTemplatesRequest>(provisioningTemplatesRequestProperties, {
    additionalProperties: s.json(),
  });

export const provisioningTemplatesRequestSchema: Schema<ProvisioningTemplatesRequest> = s.lazySchema(() =>
  s.object<ProvisioningTemplatesRequest>(
    {
      ...provisioningTemplatesRequestProperties,
      templateName: s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
      description: s.optional(s.string().check(s.minLength(0), s.maxLength(500), s.pattern("[^\\p{C}]*"))),
      templateBody: s.string().check(s.minLength(0), s.maxLength(10240), s.pattern("[\\s\\S]*")),
      provisioningRoleArn: s.string().check(s.minLength(20), s.maxLength(2048)),
      preProvisioningHook: s.optional(s.lazy(() => preProvisioningHookProvisioningTemplatesRequestSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
