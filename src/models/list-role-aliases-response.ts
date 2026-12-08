import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRoleAliasesResponse = {
  roleAliases?: string[];
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRoleAliasesResponseProperties: s.Shape<ListRoleAliasesResponse> = {
  roleAliases: s.optional(s.array(s.string())),
  nextMarker: s.optional(s.string()),
};

export const listRoleAliasesResponseInternalSchema: Schema<ListRoleAliasesResponse> =
  s.object<ListRoleAliasesResponse>(listRoleAliasesResponseProperties, { additionalProperties: s.json() });

export const listRoleAliasesResponseSchema: Schema<ListRoleAliasesResponse> = s.lazySchema(() =>
  s.object<ListRoleAliasesResponse>(
    {
      ...listRoleAliasesResponseProperties,
      roleAliases: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+"))),
      ),
      nextMarker: s.optional(s.string().check(s.maxLength(1024), s.pattern("[A-Za-z0-9+/]+={0,2}"))),
    },
    { additionalProperties: s.json() },
  ),
);
