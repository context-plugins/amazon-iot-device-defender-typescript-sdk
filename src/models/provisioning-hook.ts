import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Structure that contains <code>payloadVersion</code> and <code>targetArn</code>. */
export type ProvisioningHook = {
  payloadVersion?: string;
  targetArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const provisioningHookProperties: s.Shape<ProvisioningHook> = {
  payloadVersion: s.optional(s.string()),
  targetArn: s.string(),
};

export const provisioningHookInternalSchema: Schema<ProvisioningHook> = s.object<ProvisioningHook>(
  provisioningHookProperties,
  { additionalProperties: s.json() },
);

export const provisioningHookSchema: Schema<ProvisioningHook> = s.lazySchema(() =>
  s.object<ProvisioningHook>(
    {
      ...provisioningHookProperties,
      payloadVersion: s.optional(s.string().check(s.minLength(10), s.maxLength(32), s.pattern("^[0-9-]+$"))),
      targetArn: s.string().check(s.maxLength(2048)),
    },
    { additionalProperties: s.json() },
  ),
);
