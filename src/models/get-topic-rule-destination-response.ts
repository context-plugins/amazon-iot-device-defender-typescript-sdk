import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  topicRuleDestinationVariantWjxyjnInternalSchema,
  topicRuleDestinationVariantWjxyjnSchema,
  type TopicRuleDestinationVariantWjxyjn,
} from "./topic-rule-destination-variant-wjxyjn.js";

export type GetTopicRuleDestinationResponse = {
  topicRuleDestination?: TopicRuleDestinationVariantWjxyjn;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getTopicRuleDestinationResponseProperties: s.Shape<GetTopicRuleDestinationResponse> = {
  topicRuleDestination: s.optional(s.lazy(() => topicRuleDestinationVariantWjxyjnInternalSchema)),
};

export const getTopicRuleDestinationResponseInternalSchema: Schema<GetTopicRuleDestinationResponse> =
  s.object<GetTopicRuleDestinationResponse>(getTopicRuleDestinationResponseProperties, {
    additionalProperties: s.json(),
  });

export const getTopicRuleDestinationResponseSchema: Schema<GetTopicRuleDestinationResponse> = s.lazySchema(
  () =>
    s.object<GetTopicRuleDestinationResponse>(
      {
        ...getTopicRuleDestinationResponseProperties,
        topicRuleDestination: s.optional(s.lazy(() => topicRuleDestinationVariantWjxyjnSchema)),
      },
      { additionalProperties: s.json() },
    ),
);
