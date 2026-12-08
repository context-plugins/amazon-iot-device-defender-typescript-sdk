import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes an action that captures a CloudWatch metric. */
export type CloudwatchMetricAction = {
  roleArn: string;
  metricNamespace: string;
  metricName: string;
  metricValue: string;
  metricUnit: string;
  metricTimestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudwatchMetricActionSchema: Schema<CloudwatchMetricAction> = s.object<CloudwatchMetricAction>(
  {
    roleArn: s.string(),
    metricNamespace: s.string(),
    metricName: s.string(),
    metricValue: s.string(),
    metricUnit: s.string(),
    metricTimestamp: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
