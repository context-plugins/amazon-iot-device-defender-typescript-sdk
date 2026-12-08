import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PreProvisioningHook = {
  payloadVersion?: string;
  targetArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const preProvisioningHookProperties: s.Shape<PreProvisioningHook> = {
  payloadVersion: s.optional(s.string()),
  targetArn: s.string(),
};

export const preProvisioningHookInternalSchema: Schema<PreProvisioningHook> = s.object<PreProvisioningHook>(
  preProvisioningHookProperties,
  { additionalProperties: s.json() },
);

export const preProvisioningHookSchema: Schema<PreProvisioningHook> = s.lazySchema(() =>
  s.object<PreProvisioningHook>(
    {
      ...preProvisioningHookProperties,
      payloadVersion: s.optional(s.string().check(s.minLength(10), s.maxLength(32), s.pattern("^[0-9-]+$"))),
      targetArn: s.string().check(s.maxLength(2048)),
    },
    { additionalProperties: s.json() },
  ),
);
