import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudwatchAlarm = {
  roleArn: string;
  alarmName: string;
  stateReason: string;
  stateValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudwatchAlarmSchema: Schema<CloudwatchAlarm> = s.object<CloudwatchAlarm>(
  {
    roleArn: s.string(),
    alarmName: s.string(),
    stateReason: s.string(),
    stateValue: s.string(),
  },
  { additionalProperties: s.json() },
);
