import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyInternalSchema, policySchema, type Policy } from "./policy.js";

export type ImplicitDenyDenied = {
  policies?: Policy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const implicitDenyDeniedProperties: s.Shape<ImplicitDenyDenied> = {
  policies: s.optional(s.array(s.lazy(() => policyInternalSchema))),
};

export const implicitDenyDeniedInternalSchema: Schema<ImplicitDenyDenied> = s.object<ImplicitDenyDenied>(
  implicitDenyDeniedProperties,
  { additionalProperties: s.json() },
);

export const implicitDenyDeniedSchema: Schema<ImplicitDenyDenied> = s.lazySchema(() =>
  s.object<ImplicitDenyDenied>(
    {
      ...implicitDenyDeniedProperties,
      policies: s.optional(s.array(s.lazy(() => policySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
