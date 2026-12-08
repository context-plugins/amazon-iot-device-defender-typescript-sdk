import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes a rule. */
export type TopicRuleListItem = {
  ruleArn?: string;
  ruleName?: string;
  topicPattern?: string;
  createdAt?: Date;
  ruleDisabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const topicRuleListItemProperties: s.Shape<TopicRuleListItem> = {
  ruleArn: s.optional(s.string()),
  ruleName: s.optional(s.string()),
  topicPattern: s.optional(s.string()),
  createdAt: s.optional(s.dateTime()),
  ruleDisabled: s.optional(s.boolean()),
};

export const topicRuleListItemInternalSchema: Schema<TopicRuleListItem> = s.object<TopicRuleListItem>(
  topicRuleListItemProperties,
  { additionalProperties: s.json() },
);

export const topicRuleListItemSchema: Schema<TopicRuleListItem> = s.lazySchema(() =>
  s.object<TopicRuleListItem>(
    {
      ...topicRuleListItemProperties,
      ruleName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("^[a-zA-Z0-9_]+$"))),
    },
    { additionalProperties: s.json() },
  ),
);
