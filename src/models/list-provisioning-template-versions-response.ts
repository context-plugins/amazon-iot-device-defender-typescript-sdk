import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  provisioningTemplateVersionSummarySchema,
  type ProvisioningTemplateVersionSummary,
} from "./provisioning-template-version-summary.js";

export type ListProvisioningTemplateVersionsResponse = {
  versions?: ProvisioningTemplateVersionSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProvisioningTemplateVersionsResponseSchema: Schema<ListProvisioningTemplateVersionsResponse> =
  s.object<ListProvisioningTemplateVersionsResponse>(
    {
      versions: s.optional(s.array(s.lazy(() => provisioningTemplateVersionSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
