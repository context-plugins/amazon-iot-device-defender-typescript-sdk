import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { alertTargetInternalSchema, alertTargetSchema, type AlertTarget } from "./alert-target.js";

export type AlertTargets = {
  alertTargetArn: string;
  roleArn: string;
  /** A structure containing the alert target ARN and the role ARN. */
  additionalProperties?: Record<string, AlertTarget>;
};

const alertTargetsProperties: s.Shape<AlertTargets> = {
  alertTargetArn: s.string(),
  roleArn: s.string(),
};

export const alertTargetsInternalSchema: Schema<AlertTargets> = s.object<AlertTargets>(
  alertTargetsProperties,
  { additionalProperties: alertTargetInternalSchema },
);

export const alertTargetsSchema: Schema<AlertTargets> = s.lazySchema(() =>
  s.object<AlertTargets>(
    {
      ...alertTargetsProperties,
      roleArn: s.string().check(s.minLength(20), s.maxLength(2048)),
    },
    { additionalProperties: alertTargetSchema },
  ),
);
