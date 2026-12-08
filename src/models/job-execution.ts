import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobExecutionStatusVariantPxadkiSchema,
  type JobExecutionStatusVariantPxadki,
} from "./job-execution-status-variant-pxadki.js";
import { statusDetailsInternalSchema, statusDetailsSchema, type StatusDetails } from "./status-details.js";

/** The job execution object represents the execution of a job on a particular device. */
export type JobExecution = {
  jobId?: string;
  status?: JobExecutionStatusVariantPxadki;
  forceCanceled?: boolean;
  statusDetails?: StatusDetails;
  thingArn?: string;
  queuedAt?: Date;
  startedAt?: Date;
  lastUpdatedAt?: Date;
  executionNumber?: number;
  versionNumber?: number;
  approximateSecondsBeforeTimedOut?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobExecutionProperties: s.Shape<JobExecution> = {
  jobId: s.optional(s.string()),
  status: s.optional(s.lazy(() => jobExecutionStatusVariantPxadkiSchema)),
  forceCanceled: s.optional(s.boolean()),
  statusDetails: s.optional(s.lazy(() => statusDetailsInternalSchema)),
  thingArn: s.optional(s.string()),
  queuedAt: s.optional(s.dateTime()),
  startedAt: s.optional(s.dateTime()),
  lastUpdatedAt: s.optional(s.dateTime()),
  executionNumber: s.optional(s.int()),
  versionNumber: s.optional(s.int()),
  approximateSecondsBeforeTimedOut: s.optional(s.int()),
};

export const jobExecutionInternalSchema: Schema<JobExecution> = s.object<JobExecution>(
  jobExecutionProperties,
  { additionalProperties: s.json() },
);

export const jobExecutionSchema: Schema<JobExecution> = s.lazySchema(() =>
  s.object<JobExecution>(
    {
      ...jobExecutionProperties,
      jobId: s.optional(s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9_-]+"))),
      statusDetails: s.optional(s.lazy(() => statusDetailsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
