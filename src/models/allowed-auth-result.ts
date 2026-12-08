import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyInternalSchema, policySchema, type Policy } from "./policy.js";

export type AllowedAuthResult = {
  policies?: Policy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const allowedAuthResultProperties: s.Shape<AllowedAuthResult> = {
  policies: s.optional(s.array(s.lazy(() => policyInternalSchema))),
};

export const allowedAuthResultInternalSchema: Schema<AllowedAuthResult> = s.object<AllowedAuthResult>(
  allowedAuthResultProperties,
  { additionalProperties: s.json() },
);

export const allowedAuthResultSchema: Schema<AllowedAuthResult> = s.lazySchema(() =>
  s.object<AllowedAuthResult>(
    {
      ...allowedAuthResultProperties,
      policies: s.optional(s.array(s.lazy(() => policySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
