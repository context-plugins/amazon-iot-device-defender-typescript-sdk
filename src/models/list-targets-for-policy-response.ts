import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTargetsForPolicyResponse = {
  targets?: string[];
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTargetsForPolicyResponseProperties: s.Shape<ListTargetsForPolicyResponse> = {
  targets: s.optional(s.array(s.string())),
  nextMarker: s.optional(s.string()),
};

export const listTargetsForPolicyResponseInternalSchema: Schema<ListTargetsForPolicyResponse> =
  s.object<ListTargetsForPolicyResponse>(listTargetsForPolicyResponseProperties, {
    additionalProperties: s.json(),
  });

export const listTargetsForPolicyResponseSchema: Schema<ListTargetsForPolicyResponse> = s.lazySchema(() =>
  s.object<ListTargetsForPolicyResponse>(
    {
      ...listTargetsForPolicyResponseProperties,
      nextMarker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
    },
    { additionalProperties: s.json() },
  ),
);
