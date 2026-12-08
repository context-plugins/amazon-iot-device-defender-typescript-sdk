import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  thingGroupPropertiesInternalSchema,
  thingGroupPropertiesSchema,
  type ThingGroupProperties,
} from "./thing-group-properties.js";

export type ThingGroupsRequestUpdateThingGroup = {
  /** Thing group properties. */
  thingGroupProperties: ThingGroupProperties;
  /**
   * The expected version of the thing group. If this does not match the version of the thing group
   * being updated, the update will fail.
   */
  expectedVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingGroupsRequestUpdateThingGroupProperties: s.Shape<ThingGroupsRequestUpdateThingGroup> = {
  thingGroupProperties: thingGroupPropertiesInternalSchema,
  expectedVersion: s.optional(s.int()),
};

export const thingGroupsRequestUpdateThingGroupInternalSchema: Schema<ThingGroupsRequestUpdateThingGroup> =
  s.object<ThingGroupsRequestUpdateThingGroup>(thingGroupsRequestUpdateThingGroupProperties, {
    additionalProperties: s.json(),
  });

export const thingGroupsRequestUpdateThingGroupSchema: Schema<ThingGroupsRequestUpdateThingGroup> =
  s.lazySchema(() =>
    s.object<ThingGroupsRequestUpdateThingGroup>(
      {
        ...thingGroupsRequestUpdateThingGroupProperties,
        thingGroupProperties: thingGroupPropertiesSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
