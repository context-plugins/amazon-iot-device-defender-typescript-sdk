import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  violationEventInternalSchema,
  violationEventSchema,
  type ViolationEvent,
} from "./violation-event.js";

export type ListViolationEventsResponse = {
  violationEvents?: ViolationEvent[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listViolationEventsResponseProperties: s.Shape<ListViolationEventsResponse> = {
  violationEvents: s.optional(s.array(s.lazy(() => violationEventInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listViolationEventsResponseInternalSchema: Schema<ListViolationEventsResponse> =
  s.object<ListViolationEventsResponse>(listViolationEventsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listViolationEventsResponseSchema: Schema<ListViolationEventsResponse> = s.lazySchema(() =>
  s.object<ListViolationEventsResponse>(
    {
      ...listViolationEventsResponseProperties,
      violationEvents: s.optional(s.array(s.lazy(() => violationEventSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
