import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailsMapInternalSchema, detailsMapSchema, type DetailsMap } from "./details-map.js";

/** Details of the job execution status. */
export type JobExecutionStatusDetails = {
  detailsMap?: DetailsMap;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobExecutionStatusDetailsProperties: s.Shape<JobExecutionStatusDetails> = {
  detailsMap: s.optional(s.lazy(() => detailsMapInternalSchema)),
};

export const jobExecutionStatusDetailsInternalSchema: Schema<JobExecutionStatusDetails> =
  s.object<JobExecutionStatusDetails>(jobExecutionStatusDetailsProperties, {
    additionalProperties: s.json(),
  });

export const jobExecutionStatusDetailsSchema: Schema<JobExecutionStatusDetails> = s.lazySchema(() =>
  s.object<JobExecutionStatusDetails>(
    {
      ...jobExecutionStatusDetailsProperties,
      detailsMap: s.optional(s.lazy(() => detailsMapSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
