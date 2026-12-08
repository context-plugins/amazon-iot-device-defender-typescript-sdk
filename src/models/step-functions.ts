import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StepFunctions = {
  executionNamePrefix?: string;
  stateMachineName: string;
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepFunctionsSchema: Schema<StepFunctions> = s.object<StepFunctions>(
  {
    executionNamePrefix: s.optional(s.string()),
    stateMachineName: s.string(),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
