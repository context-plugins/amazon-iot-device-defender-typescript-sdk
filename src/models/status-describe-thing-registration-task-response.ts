import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the bulk thing provisioning task. */
export const StatusDescribeThingRegistrationTaskResponse = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Cancelled: "Cancelled",
  Cancelling: "Cancelling",
} as const;
export type StatusDescribeThingRegistrationTaskResponse =
  | (typeof StatusDescribeThingRegistrationTaskResponse)[keyof typeof StatusDescribeThingRegistrationTaskResponse]
  | (string & {});

export const statusDescribeThingRegistrationTaskResponseSchema: EnumSchema<StatusDescribeThingRegistrationTaskResponse> =
  s.enumOf<StatusDescribeThingRegistrationTaskResponse>(StatusDescribeThingRegistrationTaskResponse);
