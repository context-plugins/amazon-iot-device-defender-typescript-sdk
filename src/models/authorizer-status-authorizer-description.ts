import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the authorizer. */
export const AuthorizerStatusAuthorizerDescription = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type AuthorizerStatusAuthorizerDescription =
  | (typeof AuthorizerStatusAuthorizerDescription)[keyof typeof AuthorizerStatusAuthorizerDescription]
  | (string & {});

export const authorizerStatusAuthorizerDescriptionSchema: EnumSchema<AuthorizerStatusAuthorizerDescription> =
  s.enumOf<AuthorizerStatusAuthorizerDescription>(AuthorizerStatusAuthorizerDescription);
