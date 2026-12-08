import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PolicyTemplateName = {
  BlankPolicy: "BLANK_POLICY",
} as const;
export type PolicyTemplateName = (typeof PolicyTemplateName)[keyof typeof PolicyTemplateName] | (string & {});

export const policyTemplateNameSchema: EnumSchema<PolicyTemplateName> =
  s.enumOf<PolicyTemplateName>(PolicyTemplateName);
