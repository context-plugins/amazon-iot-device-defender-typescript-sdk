import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  documentParameterInternalSchema,
  documentParameterSchema,
  type DocumentParameter,
} from "./document-parameter.js";

export type DescribeManagedJobTemplateResponse = {
  templateName?: string;
  templateArn?: string;
  description?: string;
  templateVersion?: string;
  environments?: string[];
  documentParameters?: DocumentParameter[];
  document?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeManagedJobTemplateResponseProperties: s.Shape<DescribeManagedJobTemplateResponse> = {
  templateName: s.optional(s.string()),
  templateArn: s.optional(s.string()),
  description: s.optional(s.string()),
  templateVersion: s.optional(s.string()),
  environments: s.optional(s.array(s.string())),
  documentParameters: s.optional(s.array(s.lazy(() => documentParameterInternalSchema))),
  document: s.optional(s.string()),
};

export const describeManagedJobTemplateResponseInternalSchema: Schema<DescribeManagedJobTemplateResponse> =
  s.object<DescribeManagedJobTemplateResponse>(describeManagedJobTemplateResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeManagedJobTemplateResponseSchema: Schema<DescribeManagedJobTemplateResponse> =
  s.lazySchema(() =>
    s.object<DescribeManagedJobTemplateResponse>(
      {
        ...describeManagedJobTemplateResponseProperties,
        templateName: s.optional(s.string().check(s.minLength(1), s.maxLength(64))),
        templateArn: s.optional(
          s.string().check(s.minLength(1), s.maxLength(1600), s.pattern("^arn:[!-~]+$")),
        ),
        description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
        templateVersion: s.optional(s.string().check(s.pattern("^[1-9]+.[0-9]+"))),
        environments: s.optional(s.array(s.string().check(s.pattern("[^\\p{C}]+")))),
        documentParameters: s.optional(s.array(s.lazy(() => documentParameterSchema))),
        document: s.optional(s.string().check(s.maxLength(32768))),
      },
      { additionalProperties: s.json() },
    ),
  );
