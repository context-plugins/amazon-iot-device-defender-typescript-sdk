import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * <p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a
 * single metric value as an input, but when you submit the metrics value in the DeviceMetrics
 * report, you must pass it as an array with a single value.</p> </important>
 */
export const MetricType = {
  StringList: "string-list",
  IpAddressList: "ip-address-list",
  NumberList: "number-list",
  Number: "number",
} as const;
export type MetricType = (typeof MetricType)[keyof typeof MetricType] | (string & {});

export const metricTypeSchema: EnumSchema<MetricType> = s.enumOf<MetricType>(MetricType);
