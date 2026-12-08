import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateTargetsWithJobResponse = {
  jobArn?: string;
  jobId?: string;
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const associateTargetsWithJobResponseProperties: s.Shape<AssociateTargetsWithJobResponse> = {
  jobArn: s.optional(s.string()),
  jobId: s.optional(s.string()),
  description: s.optional(s.string()),
};

export const associateTargetsWithJobResponseInternalSchema: Schema<AssociateTargetsWithJobResponse> =
  s.object<AssociateTargetsWithJobResponse>(associateTargetsWithJobResponseProperties, {
    additionalProperties: s.json(),
  });

export const associateTargetsWithJobResponseSchema: Schema<AssociateTargetsWithJobResponse> = s.lazySchema(
  () =>
    s.object<AssociateTargetsWithJobResponse>(
      {
        ...associateTargetsWithJobResponseProperties,
        jobId: s.optional(s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+"))),
        description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
      },
      { additionalProperties: s.json() },
    ),
);
