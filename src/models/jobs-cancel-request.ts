import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobsCancelRequest = {
  /** (Optional)A reason code string that explains why the job was canceled. */
  reasonCode?: string;
  /** An optional comment string describing why the job was canceled. */
  comment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobsCancelRequestProperties: s.Shape<JobsCancelRequest> = {
  reasonCode: s.optional(s.string()),
  comment: s.optional(s.string()),
};

export const jobsCancelRequestInternalSchema: Schema<JobsCancelRequest> = s.object<JobsCancelRequest>(
  jobsCancelRequestProperties,
  { additionalProperties: s.json() },
);

export const jobsCancelRequestSchema: Schema<JobsCancelRequest> = s.lazySchema(() =>
  s.object<JobsCancelRequest>(
    {
      ...jobsCancelRequestProperties,
      reasonCode: s.optional(s.string().check(s.maxLength(128), s.pattern("[\\p{Upper}\\p{Digit}_]+"))),
      comment: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
