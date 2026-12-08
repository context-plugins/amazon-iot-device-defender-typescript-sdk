import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dynamicGroupStatusDescribeThingGroupResponseSchema,
  type DynamicGroupStatusDescribeThingGroupResponse,
} from "./dynamic-group-status-describe-thing-group-response.js";
import {
  thingGroupMetadataDescribeThingGroupResponseInternalSchema,
  thingGroupMetadataDescribeThingGroupResponseSchema,
  type ThingGroupMetadataDescribeThingGroupResponse,
} from "./thing-group-metadata-describe-thing-group-response.js";
import {
  thingGroupPropertiesDescribeThingGroupResponseInternalSchema,
  thingGroupPropertiesDescribeThingGroupResponseSchema,
  type ThingGroupPropertiesDescribeThingGroupResponse,
} from "./thing-group-properties-describe-thing-group-response.js";

export type DescribeThingGroupResponse = {
  thingGroupName?: string;
  thingGroupId?: string;
  thingGroupArn?: string;
  version?: number;
  thingGroupProperties?: ThingGroupPropertiesDescribeThingGroupResponse;
  thingGroupMetadata?: ThingGroupMetadataDescribeThingGroupResponse;
  indexName?: string;
  queryString?: string;
  queryVersion?: string;
  status?: DynamicGroupStatusDescribeThingGroupResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeThingGroupResponseProperties: s.Shape<DescribeThingGroupResponse> = {
  thingGroupName: s.optional(s.string()),
  thingGroupId: s.optional(s.string()),
  thingGroupArn: s.optional(s.string()),
  version: s.optional(s.int()),
  thingGroupProperties: s.optional(
    s.lazy(() => thingGroupPropertiesDescribeThingGroupResponseInternalSchema),
  ),
  thingGroupMetadata: s.optional(s.lazy(() => thingGroupMetadataDescribeThingGroupResponseInternalSchema)),
  indexName: s.optional(s.string()),
  queryString: s.optional(s.string()),
  queryVersion: s.optional(s.string()),
  status: s.optional(s.lazy(() => dynamicGroupStatusDescribeThingGroupResponseSchema)),
};

export const describeThingGroupResponseInternalSchema: Schema<DescribeThingGroupResponse> =
  s.object<DescribeThingGroupResponse>(describeThingGroupResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeThingGroupResponseSchema: Schema<DescribeThingGroupResponse> = s.lazySchema(() =>
  s.object<DescribeThingGroupResponse>(
    {
      ...describeThingGroupResponseProperties,
      thingGroupName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      thingGroupId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9\\-]+")),
      ),
      thingGroupProperties: s.optional(s.lazy(() => thingGroupPropertiesDescribeThingGroupResponseSchema)),
      thingGroupMetadata: s.optional(s.lazy(() => thingGroupMetadataDescribeThingGroupResponseSchema)),
      indexName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      queryString: s.optional(s.string().check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);
