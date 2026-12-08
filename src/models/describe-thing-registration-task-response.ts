import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDescribeThingRegistrationTaskResponseSchema,
  type StatusDescribeThingRegistrationTaskResponse,
} from "./status-describe-thing-registration-task-response.js";

export type DescribeThingRegistrationTaskResponse = {
  taskId?: string;
  creationDate?: Date;
  lastModifiedDate?: Date;
  templateBody?: string;
  inputFileBucket?: string;
  inputFileKey?: string;
  roleArn?: string;
  status?: StatusDescribeThingRegistrationTaskResponse;
  message?: string;
  successCount?: number;
  failureCount?: number;
  percentageProgress?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeThingRegistrationTaskResponseProperties: s.Shape<DescribeThingRegistrationTaskResponse> = {
  taskId: s.optional(s.string()),
  creationDate: s.optional(s.dateTime()),
  lastModifiedDate: s.optional(s.dateTime()),
  templateBody: s.optional(s.string()),
  inputFileBucket: s.optional(s.string()),
  inputFileKey: s.optional(s.string()),
  roleArn: s.optional(s.string()),
  status: s.optional(s.lazy(() => statusDescribeThingRegistrationTaskResponseSchema)),
  message: s.optional(s.string()),
  successCount: s.optional(s.int()),
  failureCount: s.optional(s.int()),
  percentageProgress: s.optional(s.int()),
};

export const describeThingRegistrationTaskResponseInternalSchema: Schema<DescribeThingRegistrationTaskResponse> =
  s.object<DescribeThingRegistrationTaskResponse>(describeThingRegistrationTaskResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeThingRegistrationTaskResponseSchema: Schema<DescribeThingRegistrationTaskResponse> =
  s.lazySchema(() =>
    s.object<DescribeThingRegistrationTaskResponse>(
      {
        ...describeThingRegistrationTaskResponseProperties,
        taskId: s.optional(s.string().check(s.maxLength(40))),
        templateBody: s.optional(
          s.string().check(s.minLength(0), s.maxLength(10240), s.pattern("[\\s\\S]*")),
        ),
        inputFileBucket: s.optional(
          s.string().check(s.minLength(3), s.maxLength(256), s.pattern("[a-zA-Z0-9._-]+")),
        ),
        inputFileKey: s.optional(
          s.string().check(s.minLength(1), s.maxLength(1024), s.pattern("[a-zA-Z0-9!_.*'()-\\/]+")),
        ),
        roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
        message: s.optional(s.string().check(s.maxLength(2048))),
        percentageProgress: s.optional(s.int().check(s.gte(0), s.lte(100))),
      },
      { additionalProperties: s.json() },
    ),
  );
