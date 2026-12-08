import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The index status. */
export const IndexStatusDescribeIndexResponse = {
  Active: "ACTIVE",
  Building: "BUILDING",
  Rebuilding: "REBUILDING",
} as const;
export type IndexStatusDescribeIndexResponse =
  | (typeof IndexStatusDescribeIndexResponse)[keyof typeof IndexStatusDescribeIndexResponse]
  | (string & {});

export const indexStatusDescribeIndexResponseSchema: EnumSchema<IndexStatusDescribeIndexResponse> =
  s.enumOf<IndexStatusDescribeIndexResponse>(IndexStatusDescribeIndexResponse);
