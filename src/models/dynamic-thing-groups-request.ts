import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";
import {
  thingGroupPropertiesInternalSchema,
  thingGroupPropertiesSchema,
  type ThingGroupProperties,
} from "./thing-group-properties.js";

export type DynamicThingGroupsRequest = {
  /** Thing group properties. */
  thingGroupProperties?: ThingGroupProperties;
  /**
   * <p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported:
   * <code>AWS_Things</code>.</p> </note>
   */
  indexName?: string;
  /**
   * <p>The dynamic thing group search query string.</p> <p>See <a
   * href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a>
   * for information about query string syntax.</p>
   */
  queryString: string;
  /**
   * <p>The dynamic thing group query version.</p> <note> <p>Currently one query version is
   * supported: "2017-09-30". If not specified, the query version defaults to this value.</p>
   * </note>
   */
  queryVersion?: string;
  /** Metadata which can be used to manage the dynamic thing group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dynamicThingGroupsRequestProperties: s.Shape<DynamicThingGroupsRequest> = {
  thingGroupProperties: s.optional(s.lazy(() => thingGroupPropertiesInternalSchema)),
  indexName: s.optional(s.string()),
  queryString: s.string(),
  queryVersion: s.optional(s.string()),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
};

export const dynamicThingGroupsRequestInternalSchema: Schema<DynamicThingGroupsRequest> =
  s.object<DynamicThingGroupsRequest>(dynamicThingGroupsRequestProperties, {
    additionalProperties: s.json(),
  });

export const dynamicThingGroupsRequestSchema: Schema<DynamicThingGroupsRequest> = s.lazySchema(() =>
  s.object<DynamicThingGroupsRequest>(
    {
      ...dynamicThingGroupsRequestProperties,
      thingGroupProperties: s.optional(s.lazy(() => thingGroupPropertiesSchema)),
      indexName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      queryString: s.string().check(s.minLength(1)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
