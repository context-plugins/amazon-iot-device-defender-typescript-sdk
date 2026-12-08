import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  policyTemplateNameReplaceDefaultPolicyVersionParamsSchema,
  type PolicyTemplateNameReplaceDefaultPolicyVersionParams,
} from "./policy-template-name-replace-default-policy-version-params.js";

/** Parameters to define a mitigation action that adds a blank policy to restrict permissions. */
export type ReplaceDefaultPolicyVersionParams = {
  templateName: PolicyTemplateNameReplaceDefaultPolicyVersionParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceDefaultPolicyVersionParamsSchema: Schema<ReplaceDefaultPolicyVersionParams> =
  s.object<ReplaceDefaultPolicyVersionParams>(
    {
      templateName: policyTemplateNameReplaceDefaultPolicyVersionParamsSchema,
    },
    { additionalProperties: s.json() },
  );
