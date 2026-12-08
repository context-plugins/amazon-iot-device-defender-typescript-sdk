import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcDestinationSummaryTopicRuleDestinationSummary = {
  subnetIds?: string[];
  securityGroups?: string[];
  vpcId?: string;
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcDestinationSummaryTopicRuleDestinationSummarySchema: Schema<VpcDestinationSummaryTopicRuleDestinationSummary> =
  s.object<VpcDestinationSummaryTopicRuleDestinationSummary>(
    {
      subnetIds: s.optional(s.array(s.string())),
      securityGroups: s.optional(s.array(s.string())),
      vpcId: s.optional(s.string()),
      roleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
