import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateJobTemplateResponse = {
  jobTemplateArn?: string;
  jobTemplateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createJobTemplateResponseProperties: s.Shape<CreateJobTemplateResponse> = {
  jobTemplateArn: s.optional(s.string()),
  jobTemplateId: s.optional(s.string()),
};

export const createJobTemplateResponseInternalSchema: Schema<CreateJobTemplateResponse> =
  s.object<CreateJobTemplateResponse>(createJobTemplateResponseProperties, {
    additionalProperties: s.json(),
  });

export const createJobTemplateResponseSchema: Schema<CreateJobTemplateResponse> = s.lazySchema(() =>
  s.object<CreateJobTemplateResponse>(
    {
      ...createJobTemplateResponseProperties,
      jobTemplateArn: s.optional(
        s.string().check(s.minLength(1), s.maxLength(1600), s.pattern("^arn:[!-~]+$")),
      ),
      jobTemplateId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
