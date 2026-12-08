import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobTemplateSummaryInternalSchema,
  jobTemplateSummarySchema,
  type JobTemplateSummary,
} from "./job-template-summary.js";

export type ListJobTemplatesResponse = {
  jobTemplates?: JobTemplateSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listJobTemplatesResponseProperties: s.Shape<ListJobTemplatesResponse> = {
  jobTemplates: s.optional(s.array(s.lazy(() => jobTemplateSummaryInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listJobTemplatesResponseInternalSchema: Schema<ListJobTemplatesResponse> =
  s.object<ListJobTemplatesResponse>(listJobTemplatesResponseProperties, { additionalProperties: s.json() });

export const listJobTemplatesResponseSchema: Schema<ListJobTemplatesResponse> = s.lazySchema(() =>
  s.object<ListJobTemplatesResponse>(
    {
      ...listJobTemplatesResponseProperties,
      jobTemplates: s.optional(s.array(s.lazy(() => jobTemplateSummarySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
