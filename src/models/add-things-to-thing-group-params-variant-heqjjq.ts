import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddThingsToThingGroupParamsVariantHeqjjq = {
  thingGroupNames: string[];
  overrideDynamicGroups?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const addThingsToThingGroupParamsVariantHeqjjqProperties: s.Shape<AddThingsToThingGroupParamsVariantHeqjjq> =
  {
    thingGroupNames: s.array(s.string()),
    overrideDynamicGroups: s.optional(s.boolean()),
  };

export const addThingsToThingGroupParamsVariantHeqjjqInternalSchema: Schema<AddThingsToThingGroupParamsVariantHeqjjq> =
  s.object<AddThingsToThingGroupParamsVariantHeqjjq>(addThingsToThingGroupParamsVariantHeqjjqProperties, {
    additionalProperties: s.json(),
  });

export const addThingsToThingGroupParamsVariantHeqjjqSchema: Schema<AddThingsToThingGroupParamsVariantHeqjjq> =
  s.lazySchema(() =>
    s.object<AddThingsToThingGroupParamsVariantHeqjjq>(
      {
        ...addThingsToThingGroupParamsVariantHeqjjqProperties,
        thingGroupNames: s
          .array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")))
          .check(s.minLength(1), s.maxLength(10)),
      },
      { additionalProperties: s.json() },
    ),
  );
