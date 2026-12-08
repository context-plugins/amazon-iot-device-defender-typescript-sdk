import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ActionType = {
  Publish: "PUBLISH",
  Subscribe: "SUBSCRIBE",
  Receive: "RECEIVE",
  Connect: "CONNECT",
} as const;
export type ActionType = (typeof ActionType)[keyof typeof ActionType] | (string & {});

export const actionTypeSchema: EnumSchema<ActionType> = s.enumOf<ActionType>(ActionType);
