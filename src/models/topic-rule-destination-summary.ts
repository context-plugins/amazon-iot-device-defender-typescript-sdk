import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpUrlSummaryInternalSchema,
  httpUrlSummarySchema,
  type HttpUrlSummary,
} from "./http-url-summary.js";
import {
  topicRuleDestinationStatusVariantHqukzzSchema,
  type TopicRuleDestinationStatusVariantHqukzz,
} from "./topic-rule-destination-status-variant-hqukzz.js";
import {
  vpcDestinationSummaryTopicRuleDestinationSummarySchema,
  type VpcDestinationSummaryTopicRuleDestinationSummary,
} from "./vpc-destination-summary-topic-rule-destination-summary.js";

/** Information about the topic rule destination. */
export type TopicRuleDestinationSummary = {
  arn?: string;
  status?: TopicRuleDestinationStatusVariantHqukzz;
  createdAt?: Date;
  lastUpdatedAt?: Date;
  statusReason?: string;
  httpUrlSummary?: HttpUrlSummary;
  vpcDestinationSummary?: VpcDestinationSummaryTopicRuleDestinationSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const topicRuleDestinationSummaryProperties: s.Shape<TopicRuleDestinationSummary> = {
  arn: s.optional(s.string()),
  status: s.optional(s.lazy(() => topicRuleDestinationStatusVariantHqukzzSchema)),
  createdAt: s.optional(s.dateTime()),
  lastUpdatedAt: s.optional(s.dateTime()),
  statusReason: s.optional(s.string()),
  httpUrlSummary: s.optional(s.lazy(() => httpUrlSummaryInternalSchema)),
  vpcDestinationSummary: s.optional(s.lazy(() => vpcDestinationSummaryTopicRuleDestinationSummarySchema)),
};

export const topicRuleDestinationSummaryInternalSchema: Schema<TopicRuleDestinationSummary> =
  s.object<TopicRuleDestinationSummary>(topicRuleDestinationSummaryProperties, {
    additionalProperties: s.json(),
  });

export const topicRuleDestinationSummarySchema: Schema<TopicRuleDestinationSummary> = s.lazySchema(() =>
  s.object<TopicRuleDestinationSummary>(
    {
      ...topicRuleDestinationSummaryProperties,
      httpUrlSummary: s.optional(s.lazy(() => httpUrlSummarySchema)),
    },
    { additionalProperties: s.json() },
  ),
);
