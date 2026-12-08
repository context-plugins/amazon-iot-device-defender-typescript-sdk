import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  topicRuleListItemInternalSchema,
  topicRuleListItemSchema,
  type TopicRuleListItem,
} from "./topic-rule-list-item.js";

/** The output from the ListTopicRules operation. */
export type ListTopicRulesResponse = {
  rules?: TopicRuleListItem[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTopicRulesResponseProperties: s.Shape<ListTopicRulesResponse> = {
  rules: s.optional(s.array(s.lazy(() => topicRuleListItemInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listTopicRulesResponseInternalSchema: Schema<ListTopicRulesResponse> =
  s.object<ListTopicRulesResponse>(listTopicRulesResponseProperties, { additionalProperties: s.json() });

export const listTopicRulesResponseSchema: Schema<ListTopicRulesResponse> = s.lazySchema(() =>
  s.object<ListTopicRulesResponse>(
    {
      ...listTopicRulesResponseProperties,
      rules: s.optional(s.array(s.lazy(() => topicRuleListItemSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
