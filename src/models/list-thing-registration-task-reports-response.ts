import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reportTypeListThingRegistrationTaskReportsResponseSchema,
  type ReportTypeListThingRegistrationTaskReportsResponse,
} from "./report-type-list-thing-registration-task-reports-response.js";

export type ListThingRegistrationTaskReportsResponse = {
  resourceLinks?: string[];
  reportType?: ReportTypeListThingRegistrationTaskReportsResponse;
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listThingRegistrationTaskReportsResponseProperties: s.Shape<ListThingRegistrationTaskReportsResponse> =
  {
    resourceLinks: s.optional(s.array(s.string())),
    reportType: s.optional(s.lazy(() => reportTypeListThingRegistrationTaskReportsResponseSchema)),
    nextToken: s.optional(s.string()),
  };

export const listThingRegistrationTaskReportsResponseInternalSchema: Schema<ListThingRegistrationTaskReportsResponse> =
  s.object<ListThingRegistrationTaskReportsResponse>(listThingRegistrationTaskReportsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listThingRegistrationTaskReportsResponseSchema: Schema<ListThingRegistrationTaskReportsResponse> =
  s.lazySchema(() =>
    s.object<ListThingRegistrationTaskReportsResponse>(
      {
        ...listThingRegistrationTaskReportsResponseProperties,
        resourceLinks: s.optional(s.array(s.string().check(s.maxLength(65535)))),
      },
      { additionalProperties: s.json() },
    ),
  );
