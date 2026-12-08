import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyInternalSchema, policySchema, type Policy } from "./policy.js";

/** Contains information that allowed the authorization. */
export type Allowed = {
  policies?: Policy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const allowedProperties: s.Shape<Allowed> = {
  policies: s.optional(s.array(s.lazy(() => policyInternalSchema))),
};

export const allowedInternalSchema: Schema<Allowed> = s.object<Allowed>(allowedProperties, {
  additionalProperties: s.json(),
});

export const allowedSchema: Schema<Allowed> = s.lazySchema(() =>
  s.object<Allowed>(
    {
      ...allowedProperties,
      policies: s.optional(s.array(s.lazy(() => policySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
