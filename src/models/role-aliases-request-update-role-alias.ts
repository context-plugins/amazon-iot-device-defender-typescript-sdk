import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoleAliasesRequestUpdateRoleAlias = {
  /** The role ARN. */
  roleArn?: string;
  /**
   * <p>The number of seconds the credential will be valid.</p> <p>This value must be less than or
   * equal to the maximum session duration of the IAM role that the role alias references.</p>
   */
  credentialDurationSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const roleAliasesRequestUpdateRoleAliasProperties: s.Shape<RoleAliasesRequestUpdateRoleAlias> = {
  roleArn: s.optional(s.string()),
  credentialDurationSeconds: s.optional(s.int()),
};

export const roleAliasesRequestUpdateRoleAliasInternalSchema: Schema<RoleAliasesRequestUpdateRoleAlias> =
  s.object<RoleAliasesRequestUpdateRoleAlias>(roleAliasesRequestUpdateRoleAliasProperties, {
    additionalProperties: s.json(),
  });

export const roleAliasesRequestUpdateRoleAliasSchema: Schema<RoleAliasesRequestUpdateRoleAlias> =
  s.lazySchema(() =>
    s.object<RoleAliasesRequestUpdateRoleAlias>(
      {
        ...roleAliasesRequestUpdateRoleAliasProperties,
        roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
        credentialDurationSeconds: s.optional(s.int().check(s.gte(900), s.lte(43200))),
      },
      { additionalProperties: s.json() },
    ),
  );
