import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateThingGroupResponse = {
  thingGroupName?: string;
  thingGroupArn?: string;
  thingGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createThingGroupResponseProperties: s.Shape<CreateThingGroupResponse> = {
  thingGroupName: s.optional(s.string()),
  thingGroupArn: s.optional(s.string()),
  thingGroupId: s.optional(s.string()),
};

export const createThingGroupResponseInternalSchema: Schema<CreateThingGroupResponse> =
  s.object<CreateThingGroupResponse>(createThingGroupResponseProperties, { additionalProperties: s.json() });

export const createThingGroupResponseSchema: Schema<CreateThingGroupResponse> = s.lazySchema(() =>
  s.object<CreateThingGroupResponse>(
    {
      ...createThingGroupResponseProperties,
      thingGroupName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      thingGroupId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9\\-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
