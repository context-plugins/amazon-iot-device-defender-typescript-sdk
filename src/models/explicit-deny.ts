import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyInternalSchema, policySchema, type Policy } from "./policy.js";

/** Information that explicitly denies authorization. */
export type ExplicitDeny = {
  policies?: Policy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const explicitDenyProperties: s.Shape<ExplicitDeny> = {
  policies: s.optional(s.array(s.lazy(() => policyInternalSchema))),
};

export const explicitDenyInternalSchema: Schema<ExplicitDeny> = s.object<ExplicitDeny>(
  explicitDenyProperties,
  { additionalProperties: s.json() },
);

export const explicitDenySchema: Schema<ExplicitDeny> = s.lazySchema(() =>
  s.object<ExplicitDeny>(
    {
      ...explicitDenyProperties,
      policies: s.optional(s.array(s.lazy(() => policySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
