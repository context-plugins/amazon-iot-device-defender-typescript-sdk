import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingRegistrationTasksRequest = {
  /** The provisioning template. */
  templateBody: string;
  /** The S3 bucket that contains the input file. */
  inputFileBucket: string;
  /**
   * The name of input file within the S3 bucket. This file contains a newline delimited JSON file.
   * Each line contains the parameter values to provision one device (thing).
   */
  inputFileKey: string;
  /** The IAM role ARN that grants permission the input file. */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingRegistrationTasksRequestProperties: s.Shape<ThingRegistrationTasksRequest> = {
  templateBody: s.string(),
  inputFileBucket: s.string(),
  inputFileKey: s.string(),
  roleArn: s.string(),
};

export const thingRegistrationTasksRequestInternalSchema: Schema<ThingRegistrationTasksRequest> =
  s.object<ThingRegistrationTasksRequest>(thingRegistrationTasksRequestProperties, {
    additionalProperties: s.json(),
  });

export const thingRegistrationTasksRequestSchema: Schema<ThingRegistrationTasksRequest> = s.lazySchema(() =>
  s.object<ThingRegistrationTasksRequest>(
    {
      ...thingRegistrationTasksRequestProperties,
      templateBody: s.string().check(s.minLength(0), s.maxLength(10240), s.pattern("[\\s\\S]*")),
      inputFileBucket: s.string().check(s.minLength(3), s.maxLength(256), s.pattern("[a-zA-Z0-9._-]+")),
      inputFileKey: s.string().check(s.minLength(1), s.maxLength(1024), s.pattern("[a-zA-Z0-9!_.*'()-\\/]+")),
      roleArn: s.string().check(s.minLength(20), s.maxLength(2048)),
    },
    { additionalProperties: s.json() },
  ),
);
