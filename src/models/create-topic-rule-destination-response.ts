import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  topicRuleDestinationVariantWjxyjnInternalSchema,
  topicRuleDestinationVariantWjxyjnSchema,
  type TopicRuleDestinationVariantWjxyjn,
} from "./topic-rule-destination-variant-wjxyjn.js";

export type CreateTopicRuleDestinationResponse = {
  topicRuleDestination?: TopicRuleDestinationVariantWjxyjn;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createTopicRuleDestinationResponseProperties: s.Shape<CreateTopicRuleDestinationResponse> = {
  topicRuleDestination: s.optional(s.lazy(() => topicRuleDestinationVariantWjxyjnInternalSchema)),
};

export const createTopicRuleDestinationResponseInternalSchema: Schema<CreateTopicRuleDestinationResponse> =
  s.object<CreateTopicRuleDestinationResponse>(createTopicRuleDestinationResponseProperties, {
    additionalProperties: s.json(),
  });

export const createTopicRuleDestinationResponseSchema: Schema<CreateTopicRuleDestinationResponse> =
  s.lazySchema(() =>
    s.object<CreateTopicRuleDestinationResponse>(
      {
        ...createTopicRuleDestinationResponseProperties,
        topicRuleDestination: s.optional(s.lazy(() => topicRuleDestinationVariantWjxyjnSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
