import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * <p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a
 * single metric value as an input, but while submitting the metrics value in the DeviceMetrics
 * report, it must be passed as an array with a single value.</p> </important>
 */
export const CustomMetricTypeVariantOqswtb = {
  StringList: "string-list",
  IpAddressList: "ip-address-list",
  NumberList: "number-list",
  Number: "number",
} as const;
export type CustomMetricTypeVariantOqswtb =
  | (typeof CustomMetricTypeVariantOqswtb)[keyof typeof CustomMetricTypeVariantOqswtb]
  | (string & {});

export const customMetricTypeVariantOqswtbSchema: EnumSchema<CustomMetricTypeVariantOqswtb> =
  s.enumOf<CustomMetricTypeVariantOqswtb>(CustomMetricTypeVariantOqswtb);
