import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of task report. */
export const ReportTypeListThingRegistrationTaskReportsResponse = {
  Errors: "ERRORS",
  Results: "RESULTS",
} as const;
export type ReportTypeListThingRegistrationTaskReportsResponse =
  | (typeof ReportTypeListThingRegistrationTaskReportsResponse)[keyof typeof ReportTypeListThingRegistrationTaskReportsResponse]
  | (string & {});

export const reportTypeListThingRegistrationTaskReportsResponseSchema: EnumSchema<ReportTypeListThingRegistrationTaskReportsResponse> =
  s.enumOf<ReportTypeListThingRegistrationTaskReportsResponse>(
    ReportTypeListThingRegistrationTaskReportsResponse,
  );
