import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IndexStatus = {
  Active: "ACTIVE",
  Building: "BUILDING",
  Rebuilding: "REBUILDING",
} as const;
export type IndexStatus = (typeof IndexStatus)[keyof typeof IndexStatus] | (string & {});

export const indexStatusSchema: EnumSchema<IndexStatus> = s.enumOf<IndexStatus>(IndexStatus);
