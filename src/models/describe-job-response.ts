import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobDescribeJobResponseInternalSchema,
  jobDescribeJobResponseSchema,
  type JobDescribeJobResponse,
} from "./job-describe-job-response.js";

export type DescribeJobResponse = {
  documentSource?: string;
  job?: JobDescribeJobResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeJobResponseProperties: s.Shape<DescribeJobResponse> = {
  documentSource: s.optional(s.string()),
  job: s.optional(s.lazy(() => jobDescribeJobResponseInternalSchema)),
};

export const describeJobResponseInternalSchema: Schema<DescribeJobResponse> = s.object<DescribeJobResponse>(
  describeJobResponseProperties,
  { additionalProperties: s.json() },
);

export const describeJobResponseSchema: Schema<DescribeJobResponse> = s.lazySchema(() =>
  s.object<DescribeJobResponse>(
    {
      ...describeJobResponseProperties,
      documentSource: s.optional(s.string().check(s.minLength(1), s.maxLength(1350))),
      job: s.optional(s.lazy(() => jobDescribeJobResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
