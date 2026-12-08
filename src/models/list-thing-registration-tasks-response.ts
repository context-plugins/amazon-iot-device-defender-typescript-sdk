import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListThingRegistrationTasksResponse = {
  taskIds?: string[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listThingRegistrationTasksResponseProperties: s.Shape<ListThingRegistrationTasksResponse> = {
  taskIds: s.optional(s.array(s.string())),
  nextToken: s.optional(s.string()),
};

export const listThingRegistrationTasksResponseInternalSchema: Schema<ListThingRegistrationTasksResponse> =
  s.object<ListThingRegistrationTasksResponse>(listThingRegistrationTasksResponseProperties, {
    additionalProperties: s.json(),
  });

export const listThingRegistrationTasksResponseSchema: Schema<ListThingRegistrationTasksResponse> =
  s.lazySchema(() =>
    s.object<ListThingRegistrationTasksResponse>(
      {
        ...listThingRegistrationTasksResponseProperties,
        taskIds: s.optional(s.array(s.string().check(s.maxLength(40)))),
      },
      { additionalProperties: s.json() },
    ),
  );
