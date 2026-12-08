import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes an action that updates a CloudWatch alarm. */
export type CloudwatchAlarmAction = {
  roleArn: string;
  alarmName: string;
  stateReason: string;
  stateValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudwatchAlarmActionSchema: Schema<CloudwatchAlarmAction> = s.object<CloudwatchAlarmAction>(
  {
    roleArn: s.string(),
    alarmName: s.string(),
    stateReason: s.string(),
    stateValue: s.string(),
  },
  { additionalProperties: s.json() },
);
