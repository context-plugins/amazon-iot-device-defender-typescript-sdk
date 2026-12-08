import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the template to be applied. The only supported value is <code>BLANK_POLICY</code>.
 */
export const PolicyTemplateNameReplaceDefaultPolicyVersionParams = {
  BlankPolicy: "BLANK_POLICY",
} as const;
export type PolicyTemplateNameReplaceDefaultPolicyVersionParams =
  | (typeof PolicyTemplateNameReplaceDefaultPolicyVersionParams)[keyof typeof PolicyTemplateNameReplaceDefaultPolicyVersionParams]
  | (string & {});

export const policyTemplateNameReplaceDefaultPolicyVersionParamsSchema: EnumSchema<PolicyTemplateNameReplaceDefaultPolicyVersionParams> =
  s.enumOf<PolicyTemplateNameReplaceDefaultPolicyVersionParams>(
    PolicyTemplateNameReplaceDefaultPolicyVersionParams,
  );
