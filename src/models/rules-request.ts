import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  topicRulePayloadInternalSchema,
  topicRulePayloadSchema,
  type TopicRulePayload,
} from "./topic-rule-payload.js";

export type RulesRequest = {
  /** Describes a rule. */
  topicRulePayload: TopicRulePayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const rulesRequestProperties: s.Shape<RulesRequest> = {
  topicRulePayload: topicRulePayloadInternalSchema,
};

export const rulesRequestInternalSchema: Schema<RulesRequest> = s.object<RulesRequest>(
  rulesRequestProperties,
  { additionalProperties: s.json() },
);

export const rulesRequestSchema: Schema<RulesRequest> = s.lazySchema(() =>
  s.object<RulesRequest>(
    {
      ...rulesRequestProperties,
      topicRulePayload: topicRulePayloadSchema,
    },
    { additionalProperties: s.json() },
  ),
);
