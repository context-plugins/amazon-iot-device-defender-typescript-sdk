import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An object that contains information about the job template. */
export type JobTemplateSummary = {
  jobTemplateArn?: string;
  jobTemplateId?: string;
  description?: string;
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobTemplateSummaryProperties: s.Shape<JobTemplateSummary> = {
  jobTemplateArn: s.optional(s.string()),
  jobTemplateId: s.optional(s.string()),
  description: s.optional(s.string()),
  createdAt: s.optional(s.dateTime()),
};

export const jobTemplateSummaryInternalSchema: Schema<JobTemplateSummary> = s.object<JobTemplateSummary>(
  jobTemplateSummaryProperties,
  { additionalProperties: s.json() },
);

export const jobTemplateSummarySchema: Schema<JobTemplateSummary> = s.lazySchema(() =>
  s.object<JobTemplateSummary>(
    {
      ...jobTemplateSummaryProperties,
      jobTemplateArn: s.optional(
        s.string().check(s.minLength(1), s.maxLength(1600), s.pattern("^arn:[!-~]+$")),
      ),
      jobTemplateId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
      ),
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
