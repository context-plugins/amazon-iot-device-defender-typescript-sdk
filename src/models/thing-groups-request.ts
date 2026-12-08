import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";
import {
  thingGroupPropertiesInternalSchema,
  thingGroupPropertiesSchema,
  type ThingGroupProperties,
} from "./thing-group-properties.js";

export type ThingGroupsRequest = {
  /** The name of the parent thing group. */
  parentGroupName?: string;
  /** Thing group properties. */
  thingGroupProperties?: ThingGroupProperties;
  /** Metadata which can be used to manage the thing group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingGroupsRequestProperties: s.Shape<ThingGroupsRequest> = {
  parentGroupName: s.optional(s.string()),
  thingGroupProperties: s.optional(s.lazy(() => thingGroupPropertiesInternalSchema)),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
};

export const thingGroupsRequestInternalSchema: Schema<ThingGroupsRequest> = s.object<ThingGroupsRequest>(
  thingGroupsRequestProperties,
  { additionalProperties: s.json() },
);

export const thingGroupsRequestSchema: Schema<ThingGroupsRequest> = s.lazySchema(() =>
  s.object<ThingGroupsRequest>(
    {
      ...thingGroupsRequestProperties,
      parentGroupName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      thingGroupProperties: s.optional(s.lazy(() => thingGroupPropertiesSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
