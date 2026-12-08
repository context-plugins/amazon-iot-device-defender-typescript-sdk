import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudwatchLogs = {
  roleArn: string;
  logGroupName: string;
  batchMode?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudwatchLogsSchema: Schema<CloudwatchLogs> = s.object<CloudwatchLogs>(
  {
    roleArn: s.string(),
    logGroupName: s.string(),
    batchMode: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
