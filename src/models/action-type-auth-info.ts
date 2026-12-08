import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of action for which the principal is being authorized. */
export const ActionTypeAuthInfo = {
  Publish: "PUBLISH",
  Subscribe: "SUBSCRIBE",
  Receive: "RECEIVE",
  Connect: "CONNECT",
} as const;
export type ActionTypeAuthInfo = (typeof ActionTypeAuthInfo)[keyof typeof ActionTypeAuthInfo] | (string & {});

export const actionTypeAuthInfoSchema: EnumSchema<ActionTypeAuthInfo> =
  s.enumOf<ActionTypeAuthInfo>(ActionTypeAuthInfo);
