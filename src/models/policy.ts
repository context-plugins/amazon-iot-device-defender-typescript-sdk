import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes an IoT policy. */
export type Policy = {
  policyName?: string;
  policyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const policyProperties: s.Shape<Policy> = {
  policyName: s.optional(s.string()),
  policyArn: s.optional(s.string()),
};

export const policyInternalSchema: Schema<Policy> = s.object<Policy>(policyProperties, {
  additionalProperties: s.json(),
});

export const policySchema: Schema<Policy> = s.lazySchema(() =>
  s.object<Policy>(
    {
      ...policyProperties,
      policyName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
