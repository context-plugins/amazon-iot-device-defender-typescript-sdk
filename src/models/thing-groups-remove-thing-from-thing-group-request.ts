import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingGroupsRemoveThingFromThingGroupRequest = {
  /** The group name. */
  thingGroupName?: string;
  /** The group ARN. */
  thingGroupArn?: string;
  /** The name of the thing to remove from the group. */
  thingName?: string;
  /** The ARN of the thing to remove from the group. */
  thingArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingGroupsRemoveThingFromThingGroupRequestProperties: s.Shape<ThingGroupsRemoveThingFromThingGroupRequest> =
  {
    thingGroupName: s.optional(s.string()),
    thingGroupArn: s.optional(s.string()),
    thingName: s.optional(s.string()),
    thingArn: s.optional(s.string()),
  };

export const thingGroupsRemoveThingFromThingGroupRequestInternalSchema: Schema<ThingGroupsRemoveThingFromThingGroupRequest> =
  s.object<ThingGroupsRemoveThingFromThingGroupRequest>(
    thingGroupsRemoveThingFromThingGroupRequestProperties,
    { additionalProperties: s.json() },
  );

export const thingGroupsRemoveThingFromThingGroupRequestSchema: Schema<ThingGroupsRemoveThingFromThingGroupRequest> =
  s.lazySchema(() =>
    s.object<ThingGroupsRemoveThingFromThingGroupRequest>(
      {
        ...thingGroupsRemoveThingFromThingGroupRequestProperties,
        thingGroupName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        ),
        thingName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
