import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartThingRegistrationTaskResponse = {
  taskId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const startThingRegistrationTaskResponseProperties: s.Shape<StartThingRegistrationTaskResponse> = {
  taskId: s.optional(s.string()),
};

export const startThingRegistrationTaskResponseInternalSchema: Schema<StartThingRegistrationTaskResponse> =
  s.object<StartThingRegistrationTaskResponse>(startThingRegistrationTaskResponseProperties, {
    additionalProperties: s.json(),
  });

export const startThingRegistrationTaskResponseSchema: Schema<StartThingRegistrationTaskResponse> =
  s.lazySchema(() =>
    s.object<StartThingRegistrationTaskResponse>(
      {
        ...startThingRegistrationTaskResponseProperties,
        taskId: s.optional(s.string().check(s.maxLength(40))),
      },
      { additionalProperties: s.json() },
    ),
  );
