import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingTypePropertiesVariantOenqfn = {
  thingTypeDescription?: string;
  searchableAttributes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingTypePropertiesVariantOenqfnProperties: s.Shape<ThingTypePropertiesVariantOenqfn> = {
  thingTypeDescription: s.optional(s.string()),
  searchableAttributes: s.optional(s.array(s.string())),
};

export const thingTypePropertiesVariantOenqfnInternalSchema: Schema<ThingTypePropertiesVariantOenqfn> =
  s.object<ThingTypePropertiesVariantOenqfn>(thingTypePropertiesVariantOenqfnProperties, {
    additionalProperties: s.json(),
  });

export const thingTypePropertiesVariantOenqfnSchema: Schema<ThingTypePropertiesVariantOenqfn> = s.lazySchema(
  () =>
    s.object<ThingTypePropertiesVariantOenqfn>(
      {
        ...thingTypePropertiesVariantOenqfnProperties,
        thingTypeDescription: s.optional(
          s.string().check(s.maxLength(2028), s.pattern("[\\p{Graph}\\x20]*")),
        ),
        searchableAttributes: s.optional(
          s.array(s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_.,@/:#-]+"))),
        ),
      },
      { additionalProperties: s.json() },
    ),
);
