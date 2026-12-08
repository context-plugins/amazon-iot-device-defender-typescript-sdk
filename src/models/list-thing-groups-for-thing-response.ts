import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupNameAndArnInternalSchema,
  groupNameAndArnSchema,
  type GroupNameAndArn,
} from "./group-name-and-arn.js";

export type ListThingGroupsForThingResponse = {
  thingGroups?: GroupNameAndArn[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listThingGroupsForThingResponseProperties: s.Shape<ListThingGroupsForThingResponse> = {
  thingGroups: s.optional(s.array(s.lazy(() => groupNameAndArnInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listThingGroupsForThingResponseInternalSchema: Schema<ListThingGroupsForThingResponse> =
  s.object<ListThingGroupsForThingResponse>(listThingGroupsForThingResponseProperties, {
    additionalProperties: s.json(),
  });

export const listThingGroupsForThingResponseSchema: Schema<ListThingGroupsForThingResponse> = s.lazySchema(
  () =>
    s.object<ListThingGroupsForThingResponse>(
      {
        ...listThingGroupsForThingResponseProperties,
        thingGroups: s.optional(s.array(s.lazy(() => groupNameAndArnSchema))),
      },
      { additionalProperties: s.json() },
    ),
);
