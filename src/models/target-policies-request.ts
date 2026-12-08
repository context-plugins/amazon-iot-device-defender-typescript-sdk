import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetPoliciesRequest = {
  /**
   * The <a
   * href="https://docs.aws.amazon.com/iot/latest/developerguide/security-iam.html">identity</a> to
   * which the policy is attached. For example, a thing group or a certificate.
   */
  target: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetPoliciesRequestSchema: Schema<TargetPoliciesRequest> = s.object<TargetPoliciesRequest>(
  {
    target: s.string(),
  },
  { additionalProperties: s.json() },
);
