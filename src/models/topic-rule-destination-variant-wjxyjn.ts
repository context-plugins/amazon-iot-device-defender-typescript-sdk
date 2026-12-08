import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpUrlPropertiesInternalSchema,
  httpUrlPropertiesSchema,
  type HttpUrlProperties,
} from "./http-url-properties.js";
import {
  topicRuleDestinationStatusVariantHqukzzSchema,
  type TopicRuleDestinationStatusVariantHqukzz,
} from "./topic-rule-destination-status-variant-hqukzz.js";
import { vpcPropertiesSchema, type VpcProperties } from "./vpc-properties.js";

export type TopicRuleDestinationVariantWjxyjn = {
  arn?: string;
  status?: TopicRuleDestinationStatusVariantHqukzz;
  createdAt?: Date;
  lastUpdatedAt?: Date;
  statusReason?: string;
  httpUrlProperties?: HttpUrlProperties;
  vpcProperties?: VpcProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const topicRuleDestinationVariantWjxyjnProperties: s.Shape<TopicRuleDestinationVariantWjxyjn> = {
  arn: s.optional(s.string()),
  status: s.optional(s.lazy(() => topicRuleDestinationStatusVariantHqukzzSchema)),
  createdAt: s.optional(s.dateTime()),
  lastUpdatedAt: s.optional(s.dateTime()),
  statusReason: s.optional(s.string()),
  httpUrlProperties: s.optional(s.lazy(() => httpUrlPropertiesInternalSchema)),
  vpcProperties: s.optional(s.lazy(() => vpcPropertiesSchema)),
};

export const topicRuleDestinationVariantWjxyjnInternalSchema: Schema<TopicRuleDestinationVariantWjxyjn> =
  s.object<TopicRuleDestinationVariantWjxyjn>(topicRuleDestinationVariantWjxyjnProperties, {
    additionalProperties: s.json(),
  });

export const topicRuleDestinationVariantWjxyjnSchema: Schema<TopicRuleDestinationVariantWjxyjn> =
  s.lazySchema(() =>
    s.object<TopicRuleDestinationVariantWjxyjn>(
      {
        ...topicRuleDestinationVariantWjxyjnProperties,
        httpUrlProperties: s.optional(s.lazy(() => httpUrlPropertiesSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
