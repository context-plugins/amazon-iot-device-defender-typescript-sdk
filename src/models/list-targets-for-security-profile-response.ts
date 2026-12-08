import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityProfileTargetSchema, type SecurityProfileTarget } from "./security-profile-target.js";

export type ListTargetsForSecurityProfileResponse = {
  securityProfileTargets?: SecurityProfileTarget[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTargetsForSecurityProfileResponseSchema: Schema<ListTargetsForSecurityProfileResponse> =
  s.object<ListTargetsForSecurityProfileResponse>(
    {
      securityProfileTargets: s.optional(s.array(s.lazy(() => securityProfileTargetSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
