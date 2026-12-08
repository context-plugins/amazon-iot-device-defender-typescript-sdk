import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Role alias description. */
export type RoleAliasDescription = {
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

const roleAliasDescriptionProperties: s.Shape<RoleAliasDescription> = {
  roleAlias: s.optional(s.string()),
  roleAliasArn: s.optional(s.string()),
  roleArn: s.optional(s.string()),
  owner: s.optional(s.string()),
  credentialDurationSeconds: s.optional(s.int()),
  creationDate: s.optional(s.dateTime()),
  lastModifiedDate: s.optional(s.dateTime()),
};

export const roleAliasDescriptionInternalSchema: Schema<RoleAliasDescription> =
  s.object<RoleAliasDescription>(roleAliasDescriptionProperties, { additionalProperties: s.json() });

export const roleAliasDescriptionSchema: Schema<RoleAliasDescription> = s.lazySchema(() =>
  s.object<RoleAliasDescription>(
    {
      ...roleAliasDescriptionProperties,
      roleAlias: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w=,@-]+"))),
      roleAliasArn: s.optional(s.string().check(s.minLength(1), s.maxLength(2048))),
      roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
      owner: s.optional(s.string().check(s.minLength(12), s.maxLength(12), s.pattern("[0-9]+"))),
      credentialDurationSeconds: s.optional(s.int().check(s.gte(900), s.lte(43200))),
    },
    { additionalProperties: s.json() },
  ),
);
