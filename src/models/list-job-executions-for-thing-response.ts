import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobExecutionSummaryForThingInternalSchema,
  jobExecutionSummaryForThingSchema,
  type JobExecutionSummaryForThing,
} from "./job-execution-summary-for-thing.js";

export type ListJobExecutionsForThingResponse = {
  executionSummaries?: JobExecutionSummaryForThing[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listJobExecutionsForThingResponseProperties: s.Shape<ListJobExecutionsForThingResponse> = {
  executionSummaries: s.optional(s.array(s.lazy(() => jobExecutionSummaryForThingInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listJobExecutionsForThingResponseInternalSchema: Schema<ListJobExecutionsForThingResponse> =
  s.object<ListJobExecutionsForThingResponse>(listJobExecutionsForThingResponseProperties, {
    additionalProperties: s.json(),
  });

export const listJobExecutionsForThingResponseSchema: Schema<ListJobExecutionsForThingResponse> =
  s.lazySchema(() =>
    s.object<ListJobExecutionsForThingResponse>(
      {
        ...listJobExecutionsForThingResponseProperties,
        executionSummaries: s.optional(s.array(s.lazy(() => jobExecutionSummaryForThingSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
