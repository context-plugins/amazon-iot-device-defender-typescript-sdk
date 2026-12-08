import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyInternalSchema, policySchema, type Policy } from "./policy.js";

/**
 * Information that implicitly denies authorization. When policy doesn't explicitly deny or allow an
 * action on a resource it is considered an implicit deny.
 */
export type ImplicitDeny = {
  policies?: Policy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const implicitDenyProperties: s.Shape<ImplicitDeny> = {
  policies: s.optional(s.array(s.lazy(() => policyInternalSchema))),
};

export const implicitDenyInternalSchema: Schema<ImplicitDeny> = s.object<ImplicitDeny>(
  implicitDenyProperties,
  { additionalProperties: s.json() },
);

export const implicitDenySchema: Schema<ImplicitDeny> = s.lazySchema(() =>
  s.object<ImplicitDeny>(
    {
      ...implicitDenyProperties,
      policies: s.optional(s.array(s.lazy(() => policySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
