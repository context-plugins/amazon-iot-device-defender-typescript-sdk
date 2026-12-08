import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes an action that sends data to CloudWatch Logs. */
export type CloudwatchLogsAction = {
  roleArn: string;
  logGroupName: string;
  batchMode?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudwatchLogsActionSchema: Schema<CloudwatchLogsAction> = s.object<CloudwatchLogsAction>(
  {
    roleArn: s.string(),
    logGroupName: s.string(),
    batchMode: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
