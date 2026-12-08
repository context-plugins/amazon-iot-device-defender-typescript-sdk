import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListThingsInThingGroupResponse = {
  things?: string[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listThingsInThingGroupResponseProperties: s.Shape<ListThingsInThingGroupResponse> = {
  things: s.optional(s.array(s.string())),
  nextToken: s.optional(s.string()),
};

export const listThingsInThingGroupResponseInternalSchema: Schema<ListThingsInThingGroupResponse> =
  s.object<ListThingsInThingGroupResponse>(listThingsInThingGroupResponseProperties, {
    additionalProperties: s.json(),
  });

export const listThingsInThingGroupResponseSchema: Schema<ListThingsInThingGroupResponse> = s.lazySchema(() =>
  s.object<ListThingsInThingGroupResponse>(
    {
      ...listThingsInThingGroupResponseProperties,
      things: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
