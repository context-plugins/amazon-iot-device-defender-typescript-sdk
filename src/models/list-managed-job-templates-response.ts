import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedJobTemplateSummaryInternalSchema,
  managedJobTemplateSummarySchema,
  type ManagedJobTemplateSummary,
} from "./managed-job-template-summary.js";

export type ListManagedJobTemplatesResponse = {
  managedJobTemplates?: ManagedJobTemplateSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listManagedJobTemplatesResponseProperties: s.Shape<ListManagedJobTemplatesResponse> = {
  managedJobTemplates: s.optional(s.array(s.lazy(() => managedJobTemplateSummaryInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listManagedJobTemplatesResponseInternalSchema: Schema<ListManagedJobTemplatesResponse> =
  s.object<ListManagedJobTemplatesResponse>(listManagedJobTemplatesResponseProperties, {
    additionalProperties: s.json(),
  });

export const listManagedJobTemplatesResponseSchema: Schema<ListManagedJobTemplatesResponse> = s.lazySchema(
  () =>
    s.object<ListManagedJobTemplatesResponse>(
      {
        ...listManagedJobTemplatesResponseProperties,
        managedJobTemplates: s.optional(s.array(s.lazy(() => managedJobTemplateSummarySchema))),
      },
      { additionalProperties: s.json() },
    ),
);
