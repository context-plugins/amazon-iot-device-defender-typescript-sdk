import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CustomMetricType = {
  StringList: "string-list",
  IpAddressList: "ip-address-list",
  NumberList: "number-list",
  Number: "number",
} as const;
export type CustomMetricType = (typeof CustomMetricType)[keyof typeof CustomMetricType] | (string & {});

export const customMetricTypeSchema: EnumSchema<CustomMetricType> =
  s.enumOf<CustomMetricType>(CustomMetricType);
