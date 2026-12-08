import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsJobAbortCriteriaInternalSchema,
  awsJobAbortCriteriaSchema,
  type AwsJobAbortCriteria,
} from "./aws-job-abort-criteria.js";

/** The criteria that determine when and how a job abort takes place. */
export type AwsJobAbortConfig = {
  abortCriteriaList?: AwsJobAbortCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const awsJobAbortConfigProperties: s.Shape<AwsJobAbortConfig> = {
  abortCriteriaList: s.optional(s.array(s.lazy(() => awsJobAbortCriteriaInternalSchema))),
};

export const awsJobAbortConfigInternalSchema: Schema<AwsJobAbortConfig> = s.object<AwsJobAbortConfig>(
  awsJobAbortConfigProperties,
  { additionalProperties: s.json() },
);

export const awsJobAbortConfigSchema: Schema<AwsJobAbortConfig> = s.lazySchema(() =>
  s.object<AwsJobAbortConfig>(
    {
      ...awsJobAbortConfigProperties,
      abortCriteriaList: s.optional(s.array(s.lazy(() => awsJobAbortCriteriaSchema)).check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);
