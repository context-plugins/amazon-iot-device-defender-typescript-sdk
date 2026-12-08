import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoleAliasDescriptionDescribeRoleAliasResponse = {
  roleAlias?: string;
  roleAliasArn?: string;
  roleArn?: string;
  owner?: string;
  credentialDurationSeconds?: number;
  creationDate?: Date;
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const roleAliasDescriptionDescribeRoleAliasResponseProperties: s.Shape<RoleAliasDescriptionDescribeRoleAliasResponse> =
  {
    roleAlias: s.optional(s.string()),
    roleAliasArn: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    owner: s.optional(s.string()),
    credentialDurationSeconds: s.optional(s.int()),
    creationDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
  };

export const roleAliasDescriptionDescribeRoleAliasResponseInternalSchema: Schema<RoleAliasDescriptionDescribeRoleAliasResponse> =
  s.object<RoleAliasDescriptionDescribeRoleAliasResponse>(
    roleAliasDescriptionDescribeRoleAliasResponseProperties,
    { additionalProperties: s.json() },
  );

export const roleAliasDescriptionDescribeRoleAliasResponseSchema: Schema<RoleAliasDescriptionDescribeRoleAliasResponse> =
  s.lazySchema(() =>
    s.object<RoleAliasDescriptionDescribeRoleAliasResponse>(
      {
        ...roleAliasDescriptionDescribeRoleAliasResponseProperties,
        roleAlias: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+"))),
        roleAliasArn: s.optional(s.string().check(s.minLength(1), s.maxLength(2048))),
        roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
        owner: s.optional(s.string().check(s.minLength(12), s.maxLength(12), s.pattern("[0-9]+"))),
        credentialDurationSeconds: s.optional(s.int().check(s.gte(900), s.lte(43200))),
      },
      { additionalProperties: s.json() },
    ),
  );
