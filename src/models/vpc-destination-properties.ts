import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The properties of a virtual private cloud (VPC) destination. */
export type VpcDestinationProperties = {
  subnetIds?: string[];
  securityGroups?: string[];
  vpcId?: string;
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcDestinationPropertiesSchema: Schema<VpcDestinationProperties> =
  s.object<VpcDestinationProperties>(
    {
      subnetIds: s.optional(s.array(s.string())),
      securityGroups: s.optional(s.array(s.string())),
      vpcId: s.optional(s.string()),
      roleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
