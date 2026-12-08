import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionInternalSchema, executionSchema, type Execution } from "./execution.js";

export type DescribeJobExecutionResponse = {
  execution?: Execution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeJobExecutionResponseProperties: s.Shape<DescribeJobExecutionResponse> = {
  execution: s.optional(s.lazy(() => executionInternalSchema)),
};

export const describeJobExecutionResponseInternalSchema: Schema<DescribeJobExecutionResponse> =
  s.object<DescribeJobExecutionResponse>(describeJobExecutionResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeJobExecutionResponseSchema: Schema<DescribeJobExecutionResponse> = s.lazySchema(() =>
  s.object<DescribeJobExecutionResponse>(
    {
      ...describeJobExecutionResponseProperties,
      execution: s.optional(s.lazy(() => executionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
