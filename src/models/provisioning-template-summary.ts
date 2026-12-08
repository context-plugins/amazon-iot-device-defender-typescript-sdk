import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  templateTypeVariantNshkjsSchema,
  type TemplateTypeVariantNshkjs,
} from "./template-type-variant-nshkjs.js";

/** A summary of information about a provisioning template. */
export type ProvisioningTemplateSummary = {
  templateArn?: string;
  templateName?: string;
  description?: string;
  creationDate?: Date;
  lastModifiedDate?: Date;
  enabled?: boolean;
  type?: TemplateTypeVariantNshkjs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const provisioningTemplateSummaryProperties: s.Shape<ProvisioningTemplateSummary> = {
  templateArn: s.optional(s.string()),
  templateName: s.optional(s.string()),
  description: s.optional(s.string()),
  creationDate: s.optional(s.dateTime()),
  lastModifiedDate: s.optional(s.dateTime()),
  enabled: s.optional(s.boolean()),
  type: s.optional(s.lazy(() => templateTypeVariantNshkjsSchema)),
};

export const provisioningTemplateSummaryInternalSchema: Schema<ProvisioningTemplateSummary> =
  s.object<ProvisioningTemplateSummary>(provisioningTemplateSummaryProperties, {
    additionalProperties: s.json(),
  });

export const provisioningTemplateSummarySchema: Schema<ProvisioningTemplateSummary> = s.lazySchema(() =>
  s.object<ProvisioningTemplateSummary>(
    {
      ...provisioningTemplateSummaryProperties,
      templateName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(36), s.pattern("^[0-9A-Za-z_-]+$")),
      ),
      description: s.optional(s.string().check(s.minLength(0), s.maxLength(500), s.pattern("[^\\p{C}]*"))),
    },
    { additionalProperties: s.json() },
  ),
);
