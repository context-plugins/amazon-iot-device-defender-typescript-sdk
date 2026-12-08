import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventConfigurationsSchema, type EventConfigurations } from "./event-configurations.js";

export type DescribeEventConfigurationsResponse = {
  eventConfigurations?: EventConfigurations;
  creationDate?: Date;
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventConfigurationsResponseSchema: Schema<DescribeEventConfigurationsResponse> =
  s.object<DescribeEventConfigurationsResponse>(
    {
      eventConfigurations: s.optional(s.lazy(() => eventConfigurationsSchema)),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
