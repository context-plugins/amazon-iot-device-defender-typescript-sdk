import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  policyTemplateNameReplaceDefaultPolicyVersionParamsSchema,
  type PolicyTemplateNameReplaceDefaultPolicyVersionParams,
} from "./policy-template-name-replace-default-policy-version-params.js";

export type ReplaceDefaultPolicyVersionParamsVariantItpawt = {
  templateName: PolicyTemplateNameReplaceDefaultPolicyVersionParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceDefaultPolicyVersionParamsVariantItpawtSchema: Schema<ReplaceDefaultPolicyVersionParamsVariantItpawt> =
  s.object<ReplaceDefaultPolicyVersionParamsVariantItpawt>(
    {
      templateName: policyTemplateNameReplaceDefaultPolicyVersionParamsSchema,
    },
    { additionalProperties: s.json() },
  );
