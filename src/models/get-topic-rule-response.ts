import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleInternalSchema, ruleSchema, type Rule } from "./rule.js";

/** The output from the GetTopicRule operation. */
export type GetTopicRuleResponse = {
  ruleArn?: string;
  rule?: Rule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getTopicRuleResponseProperties: s.Shape<GetTopicRuleResponse> = {
  ruleArn: s.optional(s.string()),
  rule: s.optional(s.lazy(() => ruleInternalSchema)),
};

export const getTopicRuleResponseInternalSchema: Schema<GetTopicRuleResponse> =
  s.object<GetTopicRuleResponse>(getTopicRuleResponseProperties, { additionalProperties: s.json() });

export const getTopicRuleResponseSchema: Schema<GetTopicRuleResponse> = s.lazySchema(() =>
  s.object<GetTopicRuleResponse>(
    {
      ...getTopicRuleResponseProperties,
      rule: s.optional(s.lazy(() => ruleSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
