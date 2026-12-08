import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A structure containing the alert target ARN and the role ARN. */
export type AlertTarget = {
  alertTargetArn: string;
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const alertTargetProperties: s.Shape<AlertTarget> = {
  alertTargetArn: s.string(),
  roleArn: s.string(),
};

export const alertTargetInternalSchema: Schema<AlertTarget> = s.object<AlertTarget>(alertTargetProperties, {
  additionalProperties: s.json(),
});

export const alertTargetSchema: Schema<AlertTarget> = s.lazySchema(() =>
  s.object<AlertTarget>(
    {
      ...alertTargetProperties,
      roleArn: s.string().check(s.minLength(20), s.maxLength(2048)),
    },
    { additionalProperties: s.json() },
  ),
);
