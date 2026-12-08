import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDynamicThingGroupResponse = {
  thingGroupName?: string;
  thingGroupArn?: string;
  thingGroupId?: string;
  indexName?: string;
  queryString?: string;
  queryVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createDynamicThingGroupResponseProperties: s.Shape<CreateDynamicThingGroupResponse> = {
  thingGroupName: s.optional(s.string()),
  thingGroupArn: s.optional(s.string()),
  thingGroupId: s.optional(s.string()),
  indexName: s.optional(s.string()),
  queryString: s.optional(s.string()),
  queryVersion: s.optional(s.string()),
};

export const createDynamicThingGroupResponseInternalSchema: Schema<CreateDynamicThingGroupResponse> =
  s.object<CreateDynamicThingGroupResponse>(createDynamicThingGroupResponseProperties, {
    additionalProperties: s.json(),
  });

export const createDynamicThingGroupResponseSchema: Schema<CreateDynamicThingGroupResponse> = s.lazySchema(
  () =>
    s.object<CreateDynamicThingGroupResponse>(
      {
        ...createDynamicThingGroupResponseProperties,
        thingGroupName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        ),
        thingGroupId: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9\\-]+")),
        ),
        indexName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        ),
        queryString: s.optional(s.string().check(s.minLength(1))),
      },
      { additionalProperties: s.json() },
    ),
);
