import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionInternalSchema, actionSchema, type Action } from "./action.js";
import { errorActionInternalSchema, errorActionSchema, type ErrorAction } from "./error-action.js";

/** Describes a rule. */
export type TopicRule = {
  ruleName?: string;
  sql?: string;
  description?: string;
  createdAt?: Date;
  actions?: Action[];
  ruleDisabled?: boolean;
  awsIotSqlVersion?: string;
  errorAction?: ErrorAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const topicRuleProperties: s.Shape<TopicRule> = {
  ruleName: s.optional(s.string()),
  sql: s.optional(s.string()),
  description: s.optional(s.string()),
  createdAt: s.optional(s.dateTime()),
  actions: s.optional(s.array(s.lazy(() => actionInternalSchema))),
  ruleDisabled: s.optional(s.boolean()),
  awsIotSqlVersion: s.optional(s.string()),
  errorAction: s.optional(s.lazy(() => errorActionInternalSchema)),
};

export const topicRuleInternalSchema: Schema<TopicRule> = s.object<TopicRule>(topicRuleProperties, {
  additionalProperties: s.json(),
});

export const topicRuleSchema: Schema<TopicRule> = s.lazySchema(() =>
  s.object<TopicRule>(
    {
      ...topicRuleProperties,
      ruleName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("^[a-zA-Z0-9_]+$"))),
      actions: s.optional(s.array(s.lazy(() => actionSchema)).check(s.minLength(0), s.maxLength(10))),
      errorAction: s.optional(s.lazy(() => errorActionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
