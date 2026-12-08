import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AuthorizerStatus = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type AuthorizerStatus = (typeof AuthorizerStatus)[keyof typeof AuthorizerStatus] | (string & {});

export const authorizerStatusSchema: EnumSchema<AuthorizerStatus> =
  s.enumOf<AuthorizerStatus>(AuthorizerStatus);
