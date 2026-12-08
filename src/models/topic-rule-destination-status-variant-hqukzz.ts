import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * <p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd>
 * <p>A topic rule destination was created but has not been confirmed. You can set
 * <code>status</code> to <code>IN_PROGRESS</code> by calling
 * <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a
 * new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt>
 * <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set
 * <code>status</code> to <code>DISABLED</code> by calling
 * <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was
 * completed, and traffic to this destination is not allowed. You can set <code>status</code> to
 * <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt>
 * <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can
 * call <code>GetTopicRuleDestination</code> for details about the error. You can set
 * <code>status</code> to <code>IN_PROGRESS</code> by calling
 * <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a
 * new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>
 */
export const TopicRuleDestinationStatusVariantHqukzz = {
  Enabled: "ENABLED",
  InProgress: "IN_PROGRESS",
  Disabled: "DISABLED",
  Error: "ERROR",
  Deleting: "DELETING",
} as const;
export type TopicRuleDestinationStatusVariantHqukzz =
  | (typeof TopicRuleDestinationStatusVariantHqukzz)[keyof typeof TopicRuleDestinationStatusVariantHqukzz]
  | (string & {});

export const topicRuleDestinationStatusVariantHqukzzSchema: EnumSchema<TopicRuleDestinationStatusVariantHqukzz> =
  s.enumOf<TopicRuleDestinationStatusVariantHqukzz>(TopicRuleDestinationStatusVariantHqukzz);
