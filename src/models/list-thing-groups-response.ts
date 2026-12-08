import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupNameAndArnInternalSchema,
  groupNameAndArnSchema,
  type GroupNameAndArn,
} from "./group-name-and-arn.js";

export type ListThingGroupsResponse = {
  thingGroups?: GroupNameAndArn[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listThingGroupsResponseProperties: s.Shape<ListThingGroupsResponse> = {
  thingGroups: s.optional(s.array(s.lazy(() => groupNameAndArnInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listThingGroupsResponseInternalSchema: Schema<ListThingGroupsResponse> =
  s.object<ListThingGroupsResponse>(listThingGroupsResponseProperties, { additionalProperties: s.json() });

export const listThingGroupsResponseSchema: Schema<ListThingGroupsResponse> = s.lazySchema(() =>
  s.object<ListThingGroupsResponse>(
    {
      ...listThingGroupsResponseProperties,
      thingGroups: s.optional(s.array(s.lazy(() => groupNameAndArnSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
