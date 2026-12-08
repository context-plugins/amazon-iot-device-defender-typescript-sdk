import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionInternalSchema, actionSchema, type Action } from "./action.js";
import { errorActionInternalSchema, errorActionSchema, type ErrorAction } from "./error-action.js";

/** Describes a rule. */
export type TopicRulePayload = {
  sql?: string;
  description?: string;
  actions?: Action[];
  ruleDisabled?: boolean;
  awsIotSqlVersion?: string;
  errorAction?: ErrorAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const topicRulePayloadProperties: s.Shape<TopicRulePayload> = {
  sql: s.optional(s.string()),
  description: s.optional(s.string()),
  actions: s.optional(s.array(s.lazy(() => actionInternalSchema))),
  ruleDisabled: s.optional(s.boolean()),
  awsIotSqlVersion: s.optional(s.string()),
  errorAction: s.optional(s.lazy(() => errorActionInternalSchema)),
};

export const topicRulePayloadInternalSchema: Schema<TopicRulePayload> = s.object<TopicRulePayload>(
  topicRulePayloadProperties,
  { additionalProperties: s.json() },
);

export const topicRulePayloadSchema: Schema<TopicRulePayload> = s.lazySchema(() =>
  s.object<TopicRulePayload>(
    {
      ...topicRulePayloadProperties,
      actions: s.optional(s.array(s.lazy(() => actionSchema)).check(s.minLength(0), s.maxLength(10))),
      errorAction: s.optional(s.lazy(() => errorActionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
