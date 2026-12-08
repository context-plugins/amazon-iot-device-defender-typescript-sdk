import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Structure that contains <code>payloadVersion</code> and <code>targetArn</code>. */
export type PreProvisioningHookProvisioningTemplatesRequest = {
  payloadVersion?: string;
  targetArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const preProvisioningHookProvisioningTemplatesRequestProperties: s.Shape<PreProvisioningHookProvisioningTemplatesRequest> =
  {
    payloadVersion: s.optional(s.string()),
    targetArn: s.optional(s.string()),
  };

export const preProvisioningHookProvisioningTemplatesRequestInternalSchema: Schema<PreProvisioningHookProvisioningTemplatesRequest> =
  s.object<PreProvisioningHookProvisioningTemplatesRequest>(
    preProvisioningHookProvisioningTemplatesRequestProperties,
    { additionalProperties: s.json() },
  );

export const preProvisioningHookProvisioningTemplatesRequestSchema: Schema<PreProvisioningHookProvisioningTemplatesRequest> =
  s.lazySchema(() =>
    s.object<PreProvisioningHookProvisioningTemplatesRequest>(
      {
        ...preProvisioningHookProvisioningTemplatesRequestProperties,
        payloadVersion: s.optional(
          s.string().check(s.minLength(10), s.maxLength(32), s.pattern("^[0-9-]+$")),
        ),
        targetArn: s.optional(s.string().check(s.maxLength(2048))),
      },
      { additionalProperties: s.json() },
    ),
  );
