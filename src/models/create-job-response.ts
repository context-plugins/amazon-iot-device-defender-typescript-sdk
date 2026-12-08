import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateJobResponse = {
  jobArn?: string;
  jobId?: string;
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createJobResponseProperties: s.Shape<CreateJobResponse> = {
  jobArn: s.optional(s.string()),
  jobId: s.optional(s.string()),
  description: s.optional(s.string()),
};

export const createJobResponseInternalSchema: Schema<CreateJobResponse> = s.object<CreateJobResponse>(
  createJobResponseProperties,
  { additionalProperties: s.json() },
);

export const createJobResponseSchema: Schema<CreateJobResponse> = s.lazySchema(() =>
  s.object<CreateJobResponse>(
    {
      ...createJobResponseProperties,
      jobId: s.optional(s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+"))),
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
