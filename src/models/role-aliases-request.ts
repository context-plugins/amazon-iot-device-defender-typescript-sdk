import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type RoleAliasesRequest = {
  /** The role ARN. */
  roleArn: string;
  /**
   * <p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p>
   * <p>This value must be less than or equal to the maximum session duration of the IAM role that
   * the role alias references.</p>
   */
  credentialDurationSeconds?: number;
  /**
   * <p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request
   * parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line
   * parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the
   * cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const roleAliasesRequestProperties: s.Shape<RoleAliasesRequest> = {
  roleArn: s.string(),
  credentialDurationSeconds: s.optional(s.int()),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
};

export const roleAliasesRequestInternalSchema: Schema<RoleAliasesRequest> = s.object<RoleAliasesRequest>(
  roleAliasesRequestProperties,
  { additionalProperties: s.json() },
);

export const roleAliasesRequestSchema: Schema<RoleAliasesRequest> = s.lazySchema(() =>
  s.object<RoleAliasesRequest>(
    {
      ...roleAliasesRequestProperties,
      roleArn: s.string().check(s.minLength(20), s.maxLength(2048)),
      credentialDurationSeconds: s.optional(s.int().check(s.gte(900), s.lte(43200))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
