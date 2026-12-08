import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The configuration information for a virtual private cloud (VPC) destination. */
export type VpcDestinationConfiguration = {
  subnetIds: string[];
  securityGroups?: string[];
  vpcId: string;
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcDestinationConfigurationSchema: Schema<VpcDestinationConfiguration> =
  s.object<VpcDestinationConfiguration>(
    {
      subnetIds: s.array(s.string()),
      securityGroups: s.optional(s.array(s.string())),
      vpcId: s.string(),
      roleArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
