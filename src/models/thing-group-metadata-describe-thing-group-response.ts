import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupNameAndArnInternalSchema,
  groupNameAndArnSchema,
  type GroupNameAndArn,
} from "./group-name-and-arn.js";

export type ThingGroupMetadataDescribeThingGroupResponse = {
  parentGroupName?: string;
  rootToParentThingGroups?: GroupNameAndArn[];
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingGroupMetadataDescribeThingGroupResponseProperties: s.Shape<ThingGroupMetadataDescribeThingGroupResponse> =
  {
    parentGroupName: s.optional(s.string()),
    rootToParentThingGroups: s.optional(s.array(s.lazy(() => groupNameAndArnInternalSchema))),
    creationDate: s.optional(s.dateTime()),
  };

export const thingGroupMetadataDescribeThingGroupResponseInternalSchema: Schema<ThingGroupMetadataDescribeThingGroupResponse> =
  s.object<ThingGroupMetadataDescribeThingGroupResponse>(
    thingGroupMetadataDescribeThingGroupResponseProperties,
    { additionalProperties: s.json() },
  );

export const thingGroupMetadataDescribeThingGroupResponseSchema: Schema<ThingGroupMetadataDescribeThingGroupResponse> =
  s.lazySchema(() =>
    s.object<ThingGroupMetadataDescribeThingGroupResponse>(
      {
        ...thingGroupMetadataDescribeThingGroupResponseProperties,
        parentGroupName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        ),
        rootToParentThingGroups: s.optional(s.array(s.lazy(() => groupNameAndArnSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
