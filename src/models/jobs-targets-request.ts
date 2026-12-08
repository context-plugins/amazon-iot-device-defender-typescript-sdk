import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobsTargetsRequest = {
  /** A list of thing group ARNs that define the targets of the job. */
  targets: string[];
  /** An optional comment string describing why the job was associated with the targets. */
  comment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobsTargetsRequestProperties: s.Shape<JobsTargetsRequest> = {
  targets: s.array(s.string()),
  comment: s.optional(s.string()),
};

export const jobsTargetsRequestInternalSchema: Schema<JobsTargetsRequest> = s.object<JobsTargetsRequest>(
  jobsTargetsRequestProperties,
  { additionalProperties: s.json() },
);

export const jobsTargetsRequestSchema: Schema<JobsTargetsRequest> = s.lazySchema(() =>
  s.object<JobsTargetsRequest>(
    {
      ...jobsTargetsRequestProperties,
      targets: s.array(s.string().check(s.maxLength(2048))).check(s.minLength(1)),
      comment: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
