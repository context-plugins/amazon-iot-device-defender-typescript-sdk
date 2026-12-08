import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The job process details. */
export type JobProcessDetails = {
  processingTargets?: string[];
  numberOfCanceledThings?: number;
  numberOfSucceededThings?: number;
  numberOfFailedThings?: number;
  numberOfRejectedThings?: number;
  numberOfQueuedThings?: number;
  numberOfInProgressThings?: number;
  numberOfRemovedThings?: number;
  numberOfTimedOutThings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobProcessDetailsSchema: Schema<JobProcessDetails> = s.object<JobProcessDetails>(
  {
    processingTargets: s.optional(s.array(s.string())),
    numberOfCanceledThings: s.optional(s.int()),
    numberOfSucceededThings: s.optional(s.int()),
    numberOfFailedThings: s.optional(s.int()),
    numberOfRejectedThings: s.optional(s.int()),
    numberOfQueuedThings: s.optional(s.int()),
    numberOfInProgressThings: s.optional(s.int()),
    numberOfRemovedThings: s.optional(s.int()),
    numberOfTimedOutThings: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
