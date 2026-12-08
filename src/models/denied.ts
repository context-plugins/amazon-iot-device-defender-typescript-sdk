import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  explicitDenyDeniedInternalSchema,
  explicitDenyDeniedSchema,
  type ExplicitDenyDenied,
} from "./explicit-deny-denied.js";
import {
  implicitDenyDeniedInternalSchema,
  implicitDenyDeniedSchema,
  type ImplicitDenyDenied,
} from "./implicit-deny-denied.js";

/** Contains information that denied the authorization. */
export type Denied = {
  implicitDeny?: ImplicitDenyDenied;
  explicitDeny?: ExplicitDenyDenied;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const deniedProperties: s.Shape<Denied> = {
  implicitDeny: s.optional(s.lazy(() => implicitDenyDeniedInternalSchema)),
  explicitDeny: s.optional(s.lazy(() => explicitDenyDeniedInternalSchema)),
};

export const deniedInternalSchema: Schema<Denied> = s.object<Denied>(deniedProperties, {
  additionalProperties: s.json(),
});

export const deniedSchema: Schema<Denied> = s.lazySchema(() =>
  s.object<Denied>(
    {
      ...deniedProperties,
      implicitDeny: s.optional(s.lazy(() => implicitDenyDeniedSchema)),
      explicitDeny: s.optional(s.lazy(() => explicitDenyDeniedSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
