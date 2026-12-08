import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRoleAliasResponse = {
  roleAlias?: string;
  roleAliasArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createRoleAliasResponseProperties: s.Shape<CreateRoleAliasResponse> = {
  roleAlias: s.optional(s.string()),
  roleAliasArn: s.optional(s.string()),
};

export const createRoleAliasResponseInternalSchema: Schema<CreateRoleAliasResponse> =
  s.object<CreateRoleAliasResponse>(createRoleAliasResponseProperties, { additionalProperties: s.json() });

export const createRoleAliasResponseSchema: Schema<CreateRoleAliasResponse> = s.lazySchema(() =>
  s.object<CreateRoleAliasResponse>(
    {
      ...createRoleAliasResponseProperties,
      roleAlias: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+"))),
      roleAliasArn: s.optional(s.string().check(s.minLength(1), s.maxLength(2048))),
    },
    { additionalProperties: s.json() },
  ),
);
