import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Starts execution of a Step Functions state machine. */
export type StepFunctionsAction = {
  executionNamePrefix?: string;
  stateMachineName: string;
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepFunctionsActionSchema: Schema<StepFunctionsAction> = s.object<StepFunctionsAction>(
  {
    executionNamePrefix: s.optional(s.string()),
    stateMachineName: s.string(),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
