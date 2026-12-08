import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetJobDocumentResponse = {
  document?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getJobDocumentResponseProperties: s.Shape<GetJobDocumentResponse> = {
  document: s.optional(s.string()),
};

export const getJobDocumentResponseInternalSchema: Schema<GetJobDocumentResponse> =
  s.object<GetJobDocumentResponse>(getJobDocumentResponseProperties, { additionalProperties: s.json() });

export const getJobDocumentResponseSchema: Schema<GetJobDocumentResponse> = s.lazySchema(() =>
  s.object<GetJobDocumentResponse>(
    {
      ...getJobDocumentResponseProperties,
      document: s.optional(s.string().check(s.maxLength(32768))),
    },
    { additionalProperties: s.json() },
  ),
);
