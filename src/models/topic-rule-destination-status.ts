import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TopicRuleDestinationStatus = {
  Enabled: "ENABLED",
  InProgress: "IN_PROGRESS",
  Disabled: "DISABLED",
  Error: "ERROR",
  Deleting: "DELETING",
} as const;
export type TopicRuleDestinationStatus =
  | (typeof TopicRuleDestinationStatus)[keyof typeof TopicRuleDestinationStatus]
  | (string & {});

export const topicRuleDestinationStatusSchema: EnumSchema<TopicRuleDestinationStatus> =
  s.enumOf<TopicRuleDestinationStatus>(TopicRuleDestinationStatus);
