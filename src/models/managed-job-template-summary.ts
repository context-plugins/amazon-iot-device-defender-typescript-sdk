import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An object that contains information about the managed template. */
export type ManagedJobTemplateSummary = {
  templateArn?: string;
  templateName?: string;
  description?: string;
  environments?: string[];
  templateVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const managedJobTemplateSummaryProperties: s.Shape<ManagedJobTemplateSummary> = {
  templateArn: s.optional(s.string()),
  templateName: s.optional(s.string()),
  description: s.optional(s.string()),
  environments: s.optional(s.array(s.string())),
  templateVersion: s.optional(s.string()),
};

export const managedJobTemplateSummaryInternalSchema: Schema<ManagedJobTemplateSummary> =
  s.object<ManagedJobTemplateSummary>(managedJobTemplateSummaryProperties, {
    additionalProperties: s.json(),
  });

export const managedJobTemplateSummarySchema: Schema<ManagedJobTemplateSummary> = s.lazySchema(() =>
  s.object<ManagedJobTemplateSummary>(
    {
      ...managedJobTemplateSummaryProperties,
      templateArn: s.optional(s.string().check(s.minLength(1), s.maxLength(1600), s.pattern("^arn:[!-~]+$"))),
      templateName: s.optional(s.string().check(s.minLength(1), s.maxLength(64))),
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
      environments: s.optional(s.array(s.string().check(s.pattern("[^\\p{C}]+")))),
      templateVersion: s.optional(s.string().check(s.pattern("^[1-9]+.[0-9]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
