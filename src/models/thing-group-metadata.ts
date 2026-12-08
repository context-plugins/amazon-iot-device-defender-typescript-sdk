import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupNameAndArnInternalSchema,
  groupNameAndArnSchema,
  type GroupNameAndArn,
} from "./group-name-and-arn.js";

/** Thing group metadata. */
export type ThingGroupMetadata = {
  parentGroupName?: string;
  rootToParentThingGroups?: GroupNameAndArn[];
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingGroupMetadataProperties: s.Shape<ThingGroupMetadata> = {
  parentGroupName: s.optional(s.string()),
  rootToParentThingGroups: s.optional(s.array(s.lazy(() => groupNameAndArnInternalSchema))),
  creationDate: s.optional(s.dateTime()),
};

export const thingGroupMetadataInternalSchema: Schema<ThingGroupMetadata> = s.object<ThingGroupMetadata>(
  thingGroupMetadataProperties,
  { additionalProperties: s.json() },
);

export const thingGroupMetadataSchema: Schema<ThingGroupMetadata> = s.lazySchema(() =>
  s.object<ThingGroupMetadata>(
    {
      ...thingGroupMetadataProperties,
      parentGroupName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      rootToParentThingGroups: s.optional(s.array(s.lazy(() => groupNameAndArnSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
