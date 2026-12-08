import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  provisioningTemplateSummaryInternalSchema,
  provisioningTemplateSummarySchema,
  type ProvisioningTemplateSummary,
} from "./provisioning-template-summary.js";

export type ListProvisioningTemplatesResponse = {
  templates?: ProvisioningTemplateSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listProvisioningTemplatesResponseProperties: s.Shape<ListProvisioningTemplatesResponse> = {
  templates: s.optional(s.array(s.lazy(() => provisioningTemplateSummaryInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listProvisioningTemplatesResponseInternalSchema: Schema<ListProvisioningTemplatesResponse> =
  s.object<ListProvisioningTemplatesResponse>(listProvisioningTemplatesResponseProperties, {
    additionalProperties: s.json(),
  });

export const listProvisioningTemplatesResponseSchema: Schema<ListProvisioningTemplatesResponse> =
  s.lazySchema(() =>
    s.object<ListProvisioningTemplatesResponse>(
      {
        ...listProvisioningTemplatesResponseProperties,
        templates: s.optional(s.array(s.lazy(() => provisioningTemplateSummarySchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
