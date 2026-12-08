import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A summary of information about a fleet provision template version. */
export type ProvisioningTemplateVersionSummary = {
  versionId?: number;
  creationDate?: Date;
  isDefaultVersion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisioningTemplateVersionSummarySchema: Schema<ProvisioningTemplateVersionSummary> =
  s.object<ProvisioningTemplateVersionSummary>(
    {
      versionId: s.optional(s.int()),
      creationDate: s.optional(s.dateTime()),
      isDefaultVersion: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
