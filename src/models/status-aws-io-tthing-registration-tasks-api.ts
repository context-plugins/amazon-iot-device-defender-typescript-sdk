import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAwsIoTThingRegistrationTasksApi = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Cancelled: "Cancelled",
  Cancelling: "Cancelling",
} as const;
export type StatusAwsIoTThingRegistrationTasksApi =
  | (typeof StatusAwsIoTThingRegistrationTasksApi)[keyof typeof StatusAwsIoTThingRegistrationTasksApi]
  | (string & {});

export const statusAwsIoTThingRegistrationTasksApiSchema: EnumSchema<StatusAwsIoTThingRegistrationTasksApi> =
  s.enumOf<StatusAwsIoTThingRegistrationTasksApi>(StatusAwsIoTThingRegistrationTasksApi);
