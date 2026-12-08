import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  topicRuleDestinationSummaryInternalSchema,
  topicRuleDestinationSummarySchema,
  type TopicRuleDestinationSummary,
} from "./topic-rule-destination-summary.js";

export type ListTopicRuleDestinationsResponse = {
  destinationSummaries?: TopicRuleDestinationSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTopicRuleDestinationsResponseProperties: s.Shape<ListTopicRuleDestinationsResponse> = {
  destinationSummaries: s.optional(s.array(s.lazy(() => topicRuleDestinationSummaryInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listTopicRuleDestinationsResponseInternalSchema: Schema<ListTopicRuleDestinationsResponse> =
  s.object<ListTopicRuleDestinationsResponse>(listTopicRuleDestinationsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listTopicRuleDestinationsResponseSchema: Schema<ListTopicRuleDestinationsResponse> =
  s.lazySchema(() =>
    s.object<ListTopicRuleDestinationsResponse>(
      {
        ...listTopicRuleDestinationsResponseProperties,
        destinationSummaries: s.optional(s.array(s.lazy(() => topicRuleDestinationSummarySchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
