import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyInternalSchema, policySchema, type Policy } from "./policy.js";

export type ExplicitDenyDenied = {
  policies?: Policy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const explicitDenyDeniedProperties: s.Shape<ExplicitDenyDenied> = {
  policies: s.optional(s.array(s.lazy(() => policyInternalSchema))),
};

export const explicitDenyDeniedInternalSchema: Schema<ExplicitDenyDenied> = s.object<ExplicitDenyDenied>(
  explicitDenyDeniedProperties,
  { additionalProperties: s.json() },
);

export const explicitDenyDeniedSchema: Schema<ExplicitDenyDenied> = s.lazySchema(() =>
  s.object<ExplicitDenyDenied>(
    {
      ...explicitDenyDeniedProperties,
      policies: s.optional(s.array(s.lazy(() => policySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
