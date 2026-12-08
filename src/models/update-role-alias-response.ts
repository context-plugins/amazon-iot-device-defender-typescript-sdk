import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateRoleAliasResponse = {
  roleAlias?: string;
  roleAliasArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateRoleAliasResponseProperties: s.Shape<UpdateRoleAliasResponse> = {
  roleAlias: s.optional(s.string()),
  roleAliasArn: s.optional(s.string()),
};

export const updateRoleAliasResponseInternalSchema: Schema<UpdateRoleAliasResponse> =
  s.object<UpdateRoleAliasResponse>(updateRoleAliasResponseProperties, { additionalProperties: s.json() });

export const updateRoleAliasResponseSchema: Schema<UpdateRoleAliasResponse> = s.lazySchema(() =>
  s.object<UpdateRoleAliasResponse>(
    {
      ...updateRoleAliasResponseProperties,
      roleAlias: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+"))),
      roleAliasArn: s.optional(s.string().check(s.minLength(1), s.maxLength(2048))),
    },
    { additionalProperties: s.json() },
  ),
);
