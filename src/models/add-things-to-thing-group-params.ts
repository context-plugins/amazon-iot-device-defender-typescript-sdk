import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Parameters used when defining a mitigation action that move a set of things to a thing group. */
export type AddThingsToThingGroupParams = {
  thingGroupNames: string[];
  overrideDynamicGroups?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const addThingsToThingGroupParamsProperties: s.Shape<AddThingsToThingGroupParams> = {
  thingGroupNames: s.array(s.string()),
  overrideDynamicGroups: s.optional(s.boolean()),
};

export const addThingsToThingGroupParamsInternalSchema: Schema<AddThingsToThingGroupParams> =
  s.object<AddThingsToThingGroupParams>(addThingsToThingGroupParamsProperties, {
    additionalProperties: s.json(),
  });

export const addThingsToThingGroupParamsSchema: Schema<AddThingsToThingGroupParams> = s.lazySchema(() =>
  s.object<AddThingsToThingGroupParams>(
    {
      ...addThingsToThingGroupParamsProperties,
      thingGroupNames: s
        .array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")))
        .check(s.minLength(1), s.maxLength(10)),
    },
    { additionalProperties: s.json() },
  ),
);
