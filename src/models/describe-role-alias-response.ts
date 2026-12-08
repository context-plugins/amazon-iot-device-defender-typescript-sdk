import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  roleAliasDescriptionDescribeRoleAliasResponseInternalSchema,
  roleAliasDescriptionDescribeRoleAliasResponseSchema,
  type RoleAliasDescriptionDescribeRoleAliasResponse,
} from "./role-alias-description-describe-role-alias-response.js";

export type DescribeRoleAliasResponse = {
  roleAliasDescription?: RoleAliasDescriptionDescribeRoleAliasResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeRoleAliasResponseProperties: s.Shape<DescribeRoleAliasResponse> = {
  roleAliasDescription: s.optional(s.lazy(() => roleAliasDescriptionDescribeRoleAliasResponseInternalSchema)),
};

export const describeRoleAliasResponseInternalSchema: Schema<DescribeRoleAliasResponse> =
  s.object<DescribeRoleAliasResponse>(describeRoleAliasResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeRoleAliasResponseSchema: Schema<DescribeRoleAliasResponse> = s.lazySchema(() =>
  s.object<DescribeRoleAliasResponse>(
    {
      ...describeRoleAliasResponseProperties,
      roleAliasDescription: s.optional(s.lazy(() => roleAliasDescriptionDescribeRoleAliasResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
