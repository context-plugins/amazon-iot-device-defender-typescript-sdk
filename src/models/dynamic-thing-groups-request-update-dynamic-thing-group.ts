import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  thingGroupPropertiesInternalSchema,
  thingGroupPropertiesSchema,
  type ThingGroupProperties,
} from "./thing-group-properties.js";

export type DynamicThingGroupsRequestUpdateDynamicThingGroup = {
  /** Thing group properties. */
  thingGroupProperties: ThingGroupProperties;
  /** The expected version of the dynamic thing group to update. */
  expectedVersion?: number;
  /**
   * <p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported:
   * <code>AWS_Things</code>.</p> </note>
   */
  indexName?: string;
  /** The dynamic thing group search query string to update. */
  queryString?: string;
  /**
   * <p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version
   * is supported: "2017-09-30". If not specified, the query version defaults to this value.</p>
   * </note>
   */
  queryVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dynamicThingGroupsRequestUpdateDynamicThingGroupProperties: s.Shape<DynamicThingGroupsRequestUpdateDynamicThingGroup> =
  {
    thingGroupProperties: thingGroupPropertiesInternalSchema,
    expectedVersion: s.optional(s.int()),
    indexName: s.optional(s.string()),
    queryString: s.optional(s.string()),
    queryVersion: s.optional(s.string()),
  };

export const dynamicThingGroupsRequestUpdateDynamicThingGroupInternalSchema: Schema<DynamicThingGroupsRequestUpdateDynamicThingGroup> =
  s.object<DynamicThingGroupsRequestUpdateDynamicThingGroup>(
    dynamicThingGroupsRequestUpdateDynamicThingGroupProperties,
    { additionalProperties: s.json() },
  );

export const dynamicThingGroupsRequestUpdateDynamicThingGroupSchema: Schema<DynamicThingGroupsRequestUpdateDynamicThingGroup> =
  s.lazySchema(() =>
    s.object<DynamicThingGroupsRequestUpdateDynamicThingGroup>(
      {
        ...dynamicThingGroupsRequestUpdateDynamicThingGroupProperties,
        thingGroupProperties: thingGroupPropertiesSchema,
        indexName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        ),
        queryString: s.optional(s.string().check(s.minLength(1))),
      },
      { additionalProperties: s.json() },
    ),
  );
