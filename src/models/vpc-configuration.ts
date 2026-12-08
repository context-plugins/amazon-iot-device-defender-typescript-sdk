import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcConfiguration = {
  subnetIds: string[];
  securityGroups?: string[];
  vpcId: string;
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcConfigurationSchema: Schema<VpcConfiguration> = s.object<VpcConfiguration>(
  {
    subnetIds: s.array(s.string()),
    securityGroups: s.optional(s.array(s.string())),
    vpcId: s.string(),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
