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

export type DeniedAuthResult = {
  implicitDeny?: ImplicitDenyDenied;
  explicitDeny?: ExplicitDenyDenied;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const deniedAuthResultProperties: s.Shape<DeniedAuthResult> = {
  implicitDeny: s.optional(s.lazy(() => implicitDenyDeniedInternalSchema)),
  explicitDeny: s.optional(s.lazy(() => explicitDenyDeniedInternalSchema)),
};

export const deniedAuthResultInternalSchema: Schema<DeniedAuthResult> = s.object<DeniedAuthResult>(
  deniedAuthResultProperties,
  { additionalProperties: s.json() },
);

export const deniedAuthResultSchema: Schema<DeniedAuthResult> = s.lazySchema(() =>
  s.object<DeniedAuthResult>(
    {
      ...deniedAuthResultProperties,
      implicitDeny: s.optional(s.lazy(() => implicitDenyDeniedSchema)),
      explicitDeny: s.optional(s.lazy(() => explicitDenyDeniedSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
